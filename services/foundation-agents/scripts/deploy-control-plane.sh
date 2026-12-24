#!/usr/bin/env bash
set -euo pipefail

if [[ "${FOUNDATION_MODEL_EXECUTION_ENABLED:-false}" != 'true' ]]; then
  echo 'Model deployment is paused pending an approved operating budget.' >&2
  exit 1
fi

: "${AWS_REGION:?AWS_REGION is required}"
: "${ACCOUNT_ID:?ACCOUNT_ID is required}"
: "${FUNCTION_NAME:?FUNCTION_NAME is required}"
: "${API_NAME:?API_NAME is required}"
: "${LAMBDA_ZIP:?LAMBDA_ZIP is required}"

work="${RUNNER_TEMP:-/tmp}/foundation-agent-deploy"
mkdir -p "$work"
function_changed=0
routes_changed=0
stage_changed=0
deployment_verified=0
integration_created=0
integration_id=""
api_id=""
stage_name=""
canary_permission_added=0
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/remove-canary-permission.sh"

snapshot_route() {
  local route_key="$1"
  local slug="$2"
  local routes_json="$3"
  local route_id
  route_id="$(jq -r --arg key "$route_key" '.Items[]? | select(.RouteKey == $key) | .RouteId' <<<"$routes_json" | head -n1)"
  if [[ -n "$route_id" ]]; then
    aws apigatewayv2 get-route --api-id "$api_id" --route-id "$route_id" --output json > "$work/route-${slug}.json"
  else
    printf '{"absent":true,"RouteKey":%s}\n' "$(jq -Rn --arg value "$route_key" '$value')" > "$work/route-${slug}.json"
  fi
}

restore_route() {
  local slug="$1"
  local snapshot="$work/route-${slug}.json"
  [[ -s "$snapshot" ]] || return 0
  local route_key route_id current_routes auth target
  route_key="$(jq -r '.RouteKey' "$snapshot")"
  current_routes="$(aws apigatewayv2 get-routes --api-id "$api_id" --output json 2>/dev/null || echo '{"Items":[]}')"
  route_id="$(jq -r --arg key "$route_key" '.Items[]? | select(.RouteKey == $key) | .RouteId' <<<"$current_routes" | head -n1)"
  if [[ "$(jq -r '.absent // false' "$snapshot")" = 'true' ]]; then
    if [[ -n "$route_id" ]]; then
      aws apigatewayv2 delete-route --api-id "$api_id" --route-id "$route_id" >/dev/null 2>&1 || true
    fi
    return 0
  fi
  [[ -n "$route_id" ]] || return 0
  auth="$(jq -r '.AuthorizationType // "NONE"' "$snapshot")"
  target="$(jq -r '.Target // empty' "$snapshot")"
  if [[ -n "$target" ]]; then
    aws apigatewayv2 update-route --api-id "$api_id" --route-id "$route_id" --authorization-type "$auth" --target "$target" >/dev/null 2>&1 || true
  else
    aws apigatewayv2 update-route --api-id "$api_id" --route-id "$route_id" --authorization-type "$auth" >/dev/null 2>&1 || true
  fi
}

# The restored routes still need their permission, so a permission that was there before stays.
restore_api_permission() {
  local statement_id="$1" area="$2" had
  had="$(jq -r --arg id "$statement_id" 'any(.Statement[]?; .Sid == $id)' "$work/original-policy.json" 2>/dev/null || echo false)"
  aws lambda remove-permission --function-name "$FUNCTION_NAME" --statement-id "$statement_id" >/dev/null 2>&1 || true
  [[ "$had" = 'true' ]] || return 0
  aws lambda add-permission \
    --function-name "$FUNCTION_NAME" \
    --statement-id "$statement_id" \
    --action lambda:InvokeFunction \
    --principal apigateway.amazonaws.com \
    --source-arn "arn:aws:execute-api:${AWS_REGION}:${ACCOUNT_ID}:${api_id}/*/*/${area}/*" >/dev/null
}

rollback() {
  local exit_status=$?
  trap - EXIT
  if [[ "$canary_permission_added" = '1' ]]; then
    if remove_canary_permission; then
      canary_permission_added=0
    else
      exit_status=1
    fi
  fi

  if [[ "$deployment_verified" = '1' ]]; then
    exit "$exit_status"
  fi
  echo 'Agent control-plane verification failed; restoring previous runtime state.' >&2

  if [[ -n "$api_id" && "$routes_changed" = '1' ]]; then
    restore_route health
    restore_route graphs
    restore_route run
    restore_route public-navigate
    restore_route public-options
    restore_api_permission FoundationAgentsInternalApiInvoke internal || exit_status=1
    restore_api_permission FoundationAgentsPublicApiInvoke public || exit_status=1
    if [[ "$integration_created" = '1' && -n "$integration_id" ]]; then
      aws apigatewayv2 delete-integration --api-id "$api_id" --integration-id "$integration_id" >/dev/null 2>&1 || true
    fi
  fi

  if [[ -n "$api_id" && -n "$stage_name" && "$stage_changed" = '1' && -s "$work/original-stage.json" ]]; then
    jq '.RouteSettings // {}' "$work/original-stage.json" > "$work/original-route-settings.json"
    aws apigatewayv2 update-stage \
      --api-id "$api_id" \
      --stage-name "$stage_name" \
      --route-settings "file://$work/original-route-settings.json" >/dev/null 2>&1 || true
  fi

  if [[ "$function_changed" = '1' && -s "$work/original-code.zip" && -s "$work/original-config.json" ]]; then
    aws lambda update-function-code --function-name "$FUNCTION_NAME" --zip-file "fileb://$work/original-code.zip" >/dev/null 2>&1 || exit 1
    aws lambda wait function-updated --function-name "$FUNCTION_NAME" >/dev/null 2>&1 || true
    jq '{Variables:(.Environment.Variables // {})}' "$work/original-config.json" > "$work/original-env.json"
    local runtime handler memory timeout
    runtime="$(jq -r '.Runtime' "$work/original-config.json")"
    handler="$(jq -r '.Handler' "$work/original-config.json")"
    memory="$(jq -r '.MemorySize' "$work/original-config.json")"
    timeout="$(jq -r '.Timeout' "$work/original-config.json")"
    aws lambda update-function-configuration \
      --function-name "$FUNCTION_NAME" \
      --runtime "$runtime" \
      --handler "$handler" \
      --memory-size "$memory" \
      --timeout "$timeout" \
      --environment "file://$work/original-env.json" >/dev/null 2>&1 || true
    aws lambda wait function-updated --function-name "$FUNCTION_NAME" >/dev/null 2>&1 || true
  fi
  exit "${exit_status:-1}"
}
trap rollback EXIT

test "$(aws sts get-caller-identity --query Account --output text)" = "$ACCOUNT_ID"
aws lambda get-function --function-name "$FUNCTION_NAME" --output json > "$work/function.json"
aws lambda get-function-configuration --function-name "$FUNCTION_NAME" --output json > "$work/original-config.json"
function_arn="$(jq -r '.Configuration.FunctionArn' "$work/function.json")"
execution_role="$(jq -r '.Configuration.Role' "$work/function.json")"
test "$function_arn" = "arn:aws:lambda:${AWS_REGION}:${ACCOUNT_ID}:function:${FUNCTION_NAME}"
test "$execution_role" = "arn:aws:iam::${ACCOUNT_ID}:role/SozoRockFoundationParentLambdaRole"
test "${AWS_ROLE_TO_ASSUME:-}" = "arn:aws:iam::${ACCOUNT_ID}:role/GitHubActionsSozorockFoundationSiteDeployRole"
code_location="$(jq -r '.Code.Location' "$work/function.json")"
test -n "$code_location"
curl --fail --silent --show-error --location "$code_location" --output "$work/original-code.zip"
test -s "$work/original-code.zip"

# The deployment role deliberately has no persistent InvokeFunction grant. Give
# that exact role a function-scoped resource-policy grant only while the model
# probes and authenticated six-agent canary run, then remove it on every exit.
remove_canary_permission
canary_permission_added=1
aws lambda add-permission \
  --function-name "$FUNCTION_NAME" \
  --statement-id FoundationAgentsDeployCanaryInvoke \
  --action lambda:InvokeFunction \
  --principal "$AWS_ROLE_TO_ASSUME" >/dev/null

api_id="$(aws apigatewayv2 get-apis --output json | jq -r --arg name "$API_NAME" '.Items[]? | select(.Name == $name) | .ApiId' | head -n1)"
test -n "$api_id"
api_endpoint="$(aws apigatewayv2 get-api --api-id "$api_id" --query ApiEndpoint --output text)"
test -n "$api_endpoint"
stage_name="$(aws apigatewayv2 get-stages --api-id "$api_id" --output json | jq -r --arg name '$default' '.Items[]? | select(.StageName == $name) | .StageName' | head -n1)"
test "$stage_name" = '$default'
aws apigatewayv2 get-stage --api-id "$api_id" --stage-name "$stage_name" --output json > "$work/original-stage.json"

routes_before="$(aws apigatewayv2 get-routes --api-id "$api_id" --output json)"
snapshot_route 'GET /internal/health' health "$routes_before"
snapshot_route 'GET /internal/v1/graphs' graphs "$routes_before"
snapshot_route 'POST /internal/v1/run' run "$routes_before"
snapshot_route 'POST /public/v1/navigate' public-navigate "$routes_before"
snapshot_route 'OPTIONS /public/v1/navigate' public-options "$routes_before"

if ! aws lambda get-policy --function-name "$FUNCTION_NAME" --query Policy --output text > "$work/original-policy.json" 2> "$work/policy-error.txt"; then
  grep -q ResourceNotFoundException "$work/policy-error.txt"
  echo '{"Statement":[]}' > "$work/original-policy.json"
fi

# AWS_REGION is injected by Lambda as a reserved runtime variable.
jq -n \
  --arg model 'openai.gpt-5.6-sol' \
  --arg key "${OPENAI_API_KEY:-}" \
  --arg provider "${OPENAI_IDENTITY_PROVIDER_ID:-}" \
  --arg service "${OPENAI_SERVICE_ACCOUNT_ID:-}" \
  --arg audience "${OPENAI_WIF_AUDIENCE:-}" \
  --arg bedrockRegion "$AWS_REGION" \
  '{Variables:{FOUNDATION_MODEL_EXECUTION_ENABLED:"true",OPENAI_AGENT_MODEL:$model,BEDROCK_MODEL_REGION:$bedrockRegion,OPENAI_API_KEY:$key,OPENAI_IDENTITY_PROVIDER_ID:$provider,OPENAI_SERVICE_ACCOUNT_ID:$service,OPENAI_WIF_AUDIENCE:$audience}} | .Variables |= with_entries(select(.value != ""))' \
  > "$work/lambda-env.json"

aws lambda update-function-code --function-name "$FUNCTION_NAME" --zip-file "fileb://$LAMBDA_ZIP" >/dev/null
function_changed=1
aws lambda wait function-updated --function-name "$FUNCTION_NAME"

selected_model=''
selected_model_region=''
for model_region in us-east-2 us-east-1 us-west-2; do
  if [[ "$model_region" = 'us-west-2' ]]; then
    candidates=(openai.gpt-oss-120b openai.gpt-oss-20b)
  else
    candidates=(openai.gpt-5.6-sol openai.gpt-oss-120b openai.gpt-oss-20b)
  fi
  for candidate in "${candidates[@]}"; do
    jq --arg model "$candidate" --arg region "$model_region" \
      '.Variables.OPENAI_AGENT_MODEL = $model | .Variables.BEDROCK_MODEL_REGION = $region' \
      "$work/lambda-env.json" > "$work/lambda-env-probe.json"
    aws lambda update-function-configuration \
      --function-name "$FUNCTION_NAME" \
      --environment "file://$work/lambda-env-probe.json" >/dev/null
    aws lambda wait function-updated --function-name "$FUNCTION_NAME"
    jq -n --arg model "$candidate" '{operation:"deployment:model-probe",model:$model}' > "$work/model-probe-payload.json"
    probe_function_error="$(aws lambda invoke \
      --function-name "$FUNCTION_NAME" \
      --cli-binary-format raw-in-base64-out \
      --payload "fileb://$work/model-probe-payload.json" \
      --query FunctionError \
      --output text \
      "$work/model-probe-response.json")"
    probe_status="$(jq -r '.statusCode // 500' "$work/model-probe-response.json")"
    if [[ "$probe_status" = '200' ]] && jq -e '.body | fromjson | .available == true' "$work/model-probe-response.json" >/dev/null; then
      selected_model="$candidate"
      selected_model_region="$model_region"
      break 2
    fi
    probe_code="$(jq -r '.body | fromjson | .failure.providerCode // .errorType // "unknown"' "$work/model-probe-response.json" 2>/dev/null || jq -r '.errorType // "unknown"' "$work/model-probe-response.json")"
    probe_detail="$(jq -r '.body | fromjson | .failure.providerDetail // .errorMessage // "not supplied"' "$work/model-probe-response.json" 2>/dev/null || jq -r '.errorMessage // "not supplied"' "$work/model-probe-response.json")"
    probe_detail="$(sed -E "s/(authorization)[\"']?[[:space:]]*[=:].*/\1=[redacted]/I; s/(bearer|basic|api[_ -]?key|token|secret)[\"']?[=: ]+[\"']?[^ ,;\"']+/\1=[redacted]/Ig" <<<"$probe_detail" | tr '\r\n\t' ' ' | cut -c1-300)"
    if [[ "$probe_function_error" != 'None' ]]; then
      probe_code="lambda_${probe_function_error}:${probe_code}"
    fi
    echo "Bedrock model probe rejected ${candidate} in ${model_region}: provider_code=${probe_code}; detail=${probe_detail}." >&2
  done
done
test -n "$selected_model"
jq --arg model "$selected_model" --arg region "$selected_model_region" \
  '.Variables.OPENAI_AGENT_MODEL = $model | .Variables.BEDROCK_MODEL_REGION = $region' \
  "$work/lambda-env.json" > "$work/lambda-env-selected.json"
mv "$work/lambda-env-selected.json" "$work/lambda-env.json"
aws lambda update-function-configuration \
  --function-name "$FUNCTION_NAME" \
  --environment "file://$work/lambda-env.json" >/dev/null
aws lambda wait function-updated --function-name "$FUNCTION_NAME"
aws lambda update-function-configuration \
  --function-name "$FUNCTION_NAME" \
  --runtime nodejs22.x \
  --handler src/handler.handler \
  --memory-size 1024 \
  --timeout 600 \
  --environment "file://$work/lambda-env.json" >/dev/null
aws lambda wait function-updated --function-name "$FUNCTION_NAME"

integrations="$(aws apigatewayv2 get-integrations --api-id "$api_id" --output json)"
integration_id="$(jq -r --arg arn "$function_arn" '.Items[]? | select(.IntegrationType == "AWS_PROXY" and .IntegrationUri == $arn) | .IntegrationId' <<<"$integrations" | head -n1)"
if [[ -z "$integration_id" ]]; then
  integration_id="$(aws apigatewayv2 create-integration \
    --api-id "$api_id" \
    --integration-type AWS_PROXY \
    --integration-uri "$function_arn" \
    --payload-format-version '2.0' \
    --query IntegrationId \
    --output text)"
  integration_created=1
fi
test -n "$integration_id"

upsert_route() {
  local route_key="$1"
  local authorization_type="${2:-AWS_IAM}"
  local current route_id
  current="$(aws apigatewayv2 get-routes --api-id "$api_id" --output json)"
  route_id="$(jq -r --arg key "$route_key" '.Items[]? | select(.RouteKey == $key) | .RouteId' <<<"$current" | head -n1)"
  if [[ -n "$route_id" ]]; then
    aws apigatewayv2 update-route --api-id "$api_id" --route-id "$route_id" --authorization-type "$authorization_type" --target "integrations/${integration_id}" >/dev/null
  else
    aws apigatewayv2 create-route --api-id "$api_id" --route-key "$route_key" --authorization-type "$authorization_type" --target "integrations/${integration_id}" >/dev/null
  fi
}
# Set before the first change, so a failure part of the way through is rolled back too.
routes_changed=1
upsert_route 'GET /internal/health'
upsert_route 'GET /internal/v1/graphs'
upsert_route 'POST /internal/v1/run'
upsert_route 'POST /public/v1/navigate' NONE
upsert_route 'OPTIONS /public/v1/navigate' NONE

# API Gateway enforces this shared token bucket across Lambda execution
# environments. The existing per-client Lambda limiter remains defense in depth.
stage_changed=1
jq '(.RouteSettings // {}) | .["POST /public/v1/navigate"] = {
  "DetailedMetricsEnabled": false,
  "ThrottlingBurstLimit": 6,
  "ThrottlingRateLimit": 1
}' "$work/original-stage.json" > "$work/route-settings.json"
aws apigatewayv2 update-stage \
  --api-id "$api_id" \
  --stage-name "$stage_name" \
  --route-settings "file://$work/route-settings.json" >/dev/null

aws lambda remove-permission --function-name "$FUNCTION_NAME" --statement-id FoundationAgentsInternalApiInvoke >/dev/null 2>&1 || true
aws lambda add-permission \
  --function-name "$FUNCTION_NAME" \
  --statement-id FoundationAgentsInternalApiInvoke \
  --action lambda:InvokeFunction \
  --principal apigateway.amazonaws.com \
  --source-arn "arn:aws:execute-api:${AWS_REGION}:${ACCOUNT_ID}:${api_id}/*/*/internal/*" >/dev/null

aws lambda remove-permission --function-name "$FUNCTION_NAME" --statement-id FoundationAgentsPublicApiInvoke >/dev/null 2>&1 || true
aws lambda add-permission \
  --function-name "$FUNCTION_NAME" \
  --statement-id FoundationAgentsPublicApiInvoke \
  --action lambda:InvokeFunction \
  --principal apigateway.amazonaws.com \
  --source-arn "arn:aws:execute-api:${AWS_REGION}:${ACCOUNT_ID}:${api_id}/*/*/public/*" >/dev/null

routes_after="$(aws apigatewayv2 get-routes --api-id "$api_id" --output json)"
for key in 'GET /internal/health' 'GET /internal/v1/graphs' 'POST /internal/v1/run'; do
  auth="$(jq -r --arg key "$key" '.Items[]? | select(.RouteKey == $key) | .AuthorizationType' <<<"$routes_after")"
  target="$(jq -r --arg key "$key" '.Items[]? | select(.RouteKey == $key) | .Target' <<<"$routes_after")"
  test "$auth" = 'AWS_IAM'
  test "$target" = "integrations/${integration_id}"
done
for key in 'POST /public/v1/navigate' 'OPTIONS /public/v1/navigate'; do
  auth="$(jq -r --arg key "$key" '.Items[]? | select(.RouteKey == $key) | .AuthorizationType' <<<"$routes_after")"
  target="$(jq -r --arg key "$key" '.Items[]? | select(.RouteKey == $key) | .Target' <<<"$routes_after")"
  test "$auth" = 'NONE'
  test "$target" = "integrations/${integration_id}"
done

stage_after="$(aws apigatewayv2 get-stage --api-id "$api_id" --stage-name "$stage_name" --output json)"
jq -e '
  .RouteSettings["POST /public/v1/navigate"].ThrottlingBurstLimit == 6 and
  .RouteSettings["POST /public/v1/navigate"].ThrottlingRateLimit == 1
' <<<"$stage_after" >/dev/null

# Prove the deployed Lambda through the API endpoint rather than requiring the
# deploy role to have direct lambda:InvokeFunction permission.
public_headers="$work/public-headers.txt"
public_status="$(curl --silent --show-error --dump-header "$public_headers" --output /dev/null --max-time 30 --write-out '%{http_code}' "${api_endpoint}/publication/rrg-v1-2025?source=api-agent-edge")"
public_location="$(awk 'BEGIN{IGNORECASE=1} /^location:/ {sub(/\r$/, ""); sub(/^location:[[:space:]]*/, ""); value=$0} END {print value}' "$public_headers")"
test "$public_status" = '308'
test "$public_location" = 'https://www.sozorockfoundation.org/publication/rrg-v1-2025?source=api-agent-edge'

# AWS_IAM must block an unsigned caller before Lambda executes.
unauth_status="$(curl --silent --show-error --output /dev/null --max-time 20 --write-out '%{http_code}' "${api_endpoint}/internal/health" || true)"
test "$unauth_status" = '403'

# The public route is intentionally read-only and schema-constrained. Prove that
# it is reachable without consuming a model turn by sending an invalid prompt.
public_navigator_status="$(curl --silent --show-error --output "$work/public-navigator.json" --max-time 30 --write-out '%{http_code}' \
  --request POST \
  -H 'content-type: application/json' \
  -H 'origin: https://www.sozorockfoundation.org' \
  --data '{"question":"x"}' \
  "${api_endpoint}/public/v1/navigate" || true)"
test "$public_navigator_status" = '400'
test "$(jq -r '.error' "$work/public-navigator.json")" = 'question_must_be_3_to_600_characters'

# At this point the production edge and authorization boundary are verified and
# can remain deployed even if the deploy role itself lacks execute-api:Invoke or
# the OpenAI model credential has not yet been provisioned.
deployment_verified=1

if [[ -n "${OPENAI_API_KEY:-}" ]]; then
  model_configured='true'
  auth_mode='api_key'
elif [[ -n "${OPENAI_IDENTITY_PROVIDER_ID:-}" && -n "${OPENAI_SERVICE_ACCOUNT_ID:-}" && -n "${OPENAI_WIF_AUDIENCE:-}" ]]; then
  model_configured='true'
  auth_mode='aws_wif'
else
  model_configured='false'
  auth_mode='none'
fi
signed_route_verified='false'
model_api_mode='unknown'
graph_status='not-run'
graph_decision='not-run'

# If curl supports AWS SigV4, attempt an authenticated end-to-end probe using
# the current role. A 403 here means only that this deploy role is not an API
# consumer; it does not weaken or roll back the IAM-protected control plane.
if curl --help all 2>/dev/null | grep -q -- '--aws-sigv4'; then
  signed_health_status="$(curl --silent --show-error \
    --output "$work/signed-health.json" \
    --max-time 30 \
    --write-out '%{http_code}' \
    --aws-sigv4 "aws:amz:${AWS_REGION}:execute-api" \
    --user "${AWS_ACCESS_KEY_ID}:${AWS_SECRET_ACCESS_KEY}" \
    -H "x-amz-security-token: ${AWS_SESSION_TOKEN}" \
    "${api_endpoint}/internal/health" || true)"

  if [[ "$signed_health_status" = '200' ]]; then
    signed_route_verified='true'
    model_configured="$(jq -r '.modelConfigured' "$work/signed-health.json")"
    auth_mode="$(jq -r '.modelAuthMode // "none"' "$work/signed-health.json")"
    model_api_mode="$(jq -r '.modelApiMode // "unknown"' "$work/signed-health.json")"
    health_model="$(jq -r '.model // "unknown"' "$work/signed-health.json")"

    if [[ "$model_configured" = 'true' ]]; then
      test "$health_model" = "$selected_model"
      if [[ "$selected_model" = 'openai.gpt-5.6-sol' ]]; then
        test "$model_api_mode" = 'responses'
      else
        test "$model_api_mode" = 'chat_completions'
      fi
      cat > "$work/run-payload.json" <<'JSON'
{"operation":"deployment:agent-canary"}
JSON
      graph_function_error="$(aws lambda invoke \
        --function-name "$FUNCTION_NAME" \
        --cli-binary-format raw-in-base64-out \
        --cli-read-timeout 0 \
        --payload "fileb://$work/run-payload.json" \
        --query 'FunctionError' \
        --output text \
        "$work/signed-run.json")"
      if [[ "$graph_function_error" = 'None' && "$(jq -r '.statusCode' "$work/signed-run.json")" = '200' ]]; then
        graph_status="$(jq -r '.body | fromjson | .status' "$work/signed-run.json")"
        graph_decision="$(jq -r '.body | fromjson | .decision' "$work/signed-run.json")"
        [[ "$graph_status" = 'review_required' || "$graph_status" = 'escalated' ]]
        [[ "$graph_decision" = 'pass' || "$graph_decision" = 'revise' || "$graph_decision" = 'escalate' ]]
      else
        failure_category="$(jq -r '.body | fromjson | .failure.category // "unknown"' "$work/signed-run.json" 2>/dev/null || echo unknown)"
        failure_status="$(jq -r '.body | fromjson | .failure.providerStatus // "unknown"' "$work/signed-run.json" 2>/dev/null || echo unknown)"
        failure_code="$(jq -r '.body | fromjson | .failure.providerCode // "unknown"' "$work/signed-run.json" 2>/dev/null || echo unknown)"
        failure_param="$(jq -r '.body | fromjson | .failure.providerParam // "unknown"' "$work/signed-run.json" 2>/dev/null || echo unknown)"
        failure_detail="$(jq -r '.body | fromjson | .failure.providerDetail // "not supplied"' "$work/signed-run.json" 2>/dev/null || echo 'not supplied')"
        echo "Authenticated direct six-agent canary failed safely: category=${failure_category}; provider_status=${failure_status}; provider_code=${failure_code}; provider_param=${failure_param}; detail=${failure_detail}." >&2
      fi
    fi
  fi
fi

if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  echo "api_id=$api_id" >> "$GITHUB_OUTPUT"
  echo "api_endpoint=$api_endpoint" >> "$GITHUB_OUTPUT"
  echo "public_navigator_endpoint=${api_endpoint}/public/v1/navigate" >> "$GITHUB_OUTPUT"
  echo "auth_mode=$auth_mode" >> "$GITHUB_OUTPUT"
  echo "model_api_mode=$model_api_mode" >> "$GITHUB_OUTPUT"
  echo "selected_model=$selected_model" >> "$GITHUB_OUTPUT"
  echo "selected_model_region=$selected_model_region" >> "$GITHUB_OUTPUT"
  echo "model_configured=$model_configured" >> "$GITHUB_OUTPUT"
  echo "signed_route_verified=$signed_route_verified" >> "$GITHUB_OUTPUT"
  echo "graph_status=$graph_status" >> "$GITHUB_OUTPUT"
  echo "graph_decision=$graph_decision" >> "$GITHUB_OUTPUT"
fi
