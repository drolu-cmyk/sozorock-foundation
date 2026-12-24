#!/usr/bin/env node
import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const template = await readFile(new URL("infra/cloudformation/parent-cloudfront.yml", root), "utf8");
const workflow = await readFile(new URL(".github/workflows/deploy-parent-cloudfront.yml", root), "utf8");
const workflowDirectory = new URL(".github/workflows/", root);
const workflowFiles = (await readdir(workflowDirectory)).filter((file) => file.endsWith(".yml")).sort();
const workflowText = (await Promise.all(workflowFiles.map((file) => readFile(new URL(file, workflowDirectory), "utf8")))).join("\n");
const agentDeployScript = await readFile(new URL("services/foundation-agents/scripts/deploy-control-plane.sh", root), "utf8");

assert.deepEqual(workflowFiles, [
  "agentic-foundation-ci.yml",
  "current-site-audit.yml",
  "deploy-foundation-agent-control-plane.yml",
  "deploy-parent-cloudfront.yml",
  "publish-legacy-health-redirect.yml",
  "render-platform-films.yml",
  "site-monitor.yml",
]);
const filmWorkflow = (await readFile(new URL("render-platform-films.yml", workflowDirectory), "utf8")).replaceAll("\r\n", "\n");
assert.match(filmWorkflow, /permissions:\n  contents: read\n/u);
assert.doesNotMatch(filmWorkflow, /id-token:|secrets\.|configure-aws-credentials|aws s3|aws cloudformation/u);
// Only the read only live monitor may run on a schedule; it holds no credentials.
const scheduledText = (await Promise.all(workflowFiles.filter((file) => file !== "site-monitor.yml").map((file) => readFile(new URL(file, workflowDirectory), "utf8")))).join("\n");
assert.doesNotMatch(scheduledText, /^\s*schedule:/mu);
const monitorWorkflow = await readFile(new URL("site-monitor.yml", workflowDirectory), "utf8");
assert.match(monitorWorkflow, /permissions:\n  contents: read\n/u);
assert.doesNotMatch(monitorWorkflow, /id-token:|secrets\.|configure-aws-credentials|uses:/u);
assert.match(monitorWorkflow, /accept-ch critical-ch server-timing nel report-to reporting-endpoints x-powered-by/u);
// Every SozoRock hostname this site links to must be covered by the header privacy monitor.
{
  const { readdir } = await import("node:fs/promises");
  const hosts = new Set();
  async function scan(dir) {
    for (const entry of await readdir(new URL(dir, root), { withFileTypes: true })) {
      const rel = `${dir}${entry.name}${entry.isDirectory() ? "/" : ""}`;
      if (entry.isDirectory()) await scan(rel);
      else if (/\.(?:[jt]sx?|mjs|json|ya?ml|html|txt|xml)$/u.test(entry.name)) {
        for (const match of (await readFile(new URL(rel, root), "utf8")).matchAll(/https:\/\/([a-z0-9-]+)\.sozorockfoundation\.org/gu)) hosts.add(match[1]);
      }
    }
  }
  for (const dir of ["src/", "public/", "worker/", "infra/"]) await scan(dir);
  const monitored = monitorWorkflow.match(/privacy_origins='([^']+)'/u)?.[1] ?? "";
  for (const host of hosts) assert.ok(monitored.includes(`https://${host}.sozorockfoundation.org`), `site monitor must check ${host}.sozorockfoundation.org`);
}
assert.doesNotMatch(template, /Accept-CH|Critical-CH|Server-Timing|Reporting-Endpoints|Report-To|\bNEL\b/iu);
assert.doesNotMatch(workflowText, /GitHubActionsSozorockAiLabDeployRole/u);
assert.doesNotMatch(workflowText, /uses:\s+[^\s]+@v\d+(?:\s|$)/u);
assert.match(workflowText, /actions\/dependency-review-action@a1d282b36b6f3519aa1f3fc636f609c47dddb294/u);
assert.match(workflowText, /audit-npm-production\.sh/u);

for (const fragment of [
  "AWS::S3::Bucket",
  "AWS::CloudFront::Distribution",
  "AWS::CloudFront::OriginAccessControl",
  "AWS::CertificateManager::Certificate",
  "AWS::ApiGatewayV2::Api",
  "AWS::ApiGatewayV2::Integration",
  "health.sozorockfoundation.org",
  "sozorockfoundation.org",
  "www.sozorockfoundation.org",
]) assert.ok(template.includes(fragment), `template includes ${fragment}`);

assert.match(template, /BlockPublicAcls:\s+true/u);
assert.match(template, /VersioningConfiguration:\s+Status: Enabled/u);
assert.match(template, /CachePolicyId: 4135ea2d-6df8-44a3-9df3-4b5a84be39ad/u);
assert.match(template, /response\(308,/u);
assert.match(template, /strict-transport-security/u);
assert.match(template, /health-systems-assurance-volume-1/u);
assert.match(template, /PathPattern: \/api\/publications\/\*/u);
assert.match(template, /HeaderValue: https:\/\/health\.sozorockfoundation\.org\/publications\/health-systems-assurance-volume-1\/access/u);
assert.match(template, /TargetOriginId: health-publications/u);
assert.match(template, /TargetOriginId: health-contact/u);
assert.doesNotMatch(workflow, /SMTP\.GOOGLE\.COM[^\n]*DELETE/iu);
assert.match(workflow, /mail-records-before/u);
assert.match(workflow, /rollback_dns/u);
assert.match(workflow, /associate-alias/u);
assert.match(workflow, /_\$\{CANONICAL_HOST\}/u);
assert.match(workflow, /Temporarily verify ownership for the Foundation CloudFront alias move/u);
assert.match(workflow, /restore_verification_records/u);
assert.match(workflow, /route53 wait resource-record-sets-changed/u);
assert.match(workflow, /enable_aliases/u);
assert.match(workflow, /bridge_mode/u);
assert.match(workflow, /AWS canonical bridge backed by CloudFront/u);
assert.match(template, /IntegrationType: HTTP_PROXY/u);
assert.match(template, /IntegrationUri: !Sub 'https:\/\/\$\{Distribution\.DomainName\}\/\{proxy\}'/u);
assert.match(template, /CanonicalBridgeApiId/u);
assert.match(workflow, /get-domain-name --domain-name "\$CANONICAL_HOST"/u);
assert.match(workflow, /update-api-mapping/u);
assert.match(await readFile(new URL("scripts/bootstrap-parent-aws.sh", root), "utf8"), /apigateway:TagResource/u);
assert.match(workflow, /rel="canonical" href="https:\/\/www\.sozorockfoundation\.org\/platforms"/u);
assert.match(workflow, /scripts\/indexnow\.mjs/u);
assert.match(agentDeployScript, /ThrottlingBurstLimit/u);
assert.match(agentDeployScript, /ThrottlingRateLimit/u);
assert.match(agentDeployScript, /FoundationAgentsDeployCanaryInvoke/u);
assert.match(agentDeployScript, /--principal "\$AWS_ROLE_TO_ASSUME"/u);
assert.match(agentDeployScript, /canary_permission_added=0/u);

await access(new URL("dist/client/index.html", root));
await access(new URL("dist/client/404.html", root));
await access(new URL("dist/client/.well-known/security.txt", root));
await access(new URL(".github/CODEOWNERS", root));
await access(new URL("SECURITY.md", root));
console.log("AWS release contract is valid.");

assert.match(workflow, /ref: \$\{\{ github\.sha \}\}/u);
assert.doesNotMatch(workflow, /google-workspace-auth\.json|Action:"UPSERT"[^\n]*DMARC/u);
assert.doesNotMatch(workflow, /issues: write|gh issue comment/u);
// Hashed files stay in place for visitors who already have a page open, and the pages go up after the files they use.
assert.doesNotMatch(workflow, /s3 sync dist\/client\/_next\/static\/[^\n]*--delete/u);
assert.match(workflow, /--delete[^\n]*--exclude '_next\/static\/\*'/u);
assert.ok(workflow.indexOf("dist/client/_next/static/") < workflow.indexOf('sync dist/client/ "s3'));
