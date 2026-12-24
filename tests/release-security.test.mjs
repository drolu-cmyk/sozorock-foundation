import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const bash = process.platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash';
const shellPath = (value) => process.platform === 'win32'
  ? value.replaceAll('\\', '/').replace(/^([A-Za-z]):/, (_, drive) => `/${drive.toLowerCase()}`)
  : value;

function runShell(command, dir, environment) {
  return spawnSync(bash, ['-c', `export PATH="$FIXTURE_PATH:$PATH"; ${command}`], {
    env: { ...process.env, ...environment, FIXTURE_PATH: shellPath(dir) },
    encoding: 'utf8',
  });
}

function sandbox(run) {
  const dir = mkdtempSync(join(tmpdir(), 'release-security-'));
  const executable = (name, body) => writeFileSync(join(dir, name), `#!/usr/bin/env bash\n${body}\n`, { mode: 0o755 });
  executable('sleep', 'exit 0');
  try { run(dir, executable); } finally { rmSync(dir, { recursive: true, force: true }); }
}

for (const [label, message, code, calls] of [
  ['successful audit', 'found 0 vulnerabilities', 0, 1],
  ['permanent authentication error', '401 audit endpoint returned an error', 1, 1],
  ['vulnerability finding', 'high severity vulnerability', 1, 1],
  ['persistent transient error', '503 Service Unavailable', 1, 3],
]) {
  test(`production audit handles ${label}`, () => sandbox((dir, executable) => {
    executable('npm', `echo call >> "$CALLS"\nprintf '%s\\n' "$MESSAGE"\nexit "$CODE"`);
    const result = runShell('bash "$SCRIPT"', dir, {
      SCRIPT: shellPath(resolve('scripts/audit-npm-production.sh')),
      CALLS: shellPath(join(dir, 'calls')), MESSAGE: message, CODE: String(code),
    });
    assert.equal(result.status, code, result.stderr);
    assert.equal(readFileSync(join(dir, 'calls'), 'utf8').trim().split('\n').length, calls);
  }));
}

for (const [mode, expected] of [['removed', 0], ['absent', 0], ['throttled', 1], ['denied', 1]]) {
  test(`canary cleanup handles ${mode}`, () => sandbox((dir, executable) => {
    executable('aws', `
[[ "$*" == 'lambda remove-permission --function-name test-function --statement-id FoundationAgentsDeployCanaryInvoke' ]] || exit 99
if [[ "$MODE" == removed && ! -f "$CALLS" ]]; then touch "$CALLS"; exit 0; fi
case "$MODE" in
  removed|absent) echo 'An error occurred (ResourceNotFoundException)' >&2;;
  throttled) echo 'An error occurred (TooManyRequestsException)' >&2;;
  denied) echo 'An error occurred (AccessDeniedException)' >&2;;
esac
exit 254`);
    const helper = resolve('services/foundation-agents/scripts/remove-canary-permission.sh');
    const result = runShell('source "$HELPER"; remove_canary_permission', dir, {
      HELPER: shellPath(helper), FUNCTION_NAME: 'test-function', MODE: mode, CALLS: shellPath(join(dir, 'calls')),
    });
    assert.equal(result.status, expected, result.stderr);
  }));
}

const deployWorkflow = readFileSync('.github/workflows/deploy-parent-cloudfront.yml', 'utf8').replaceAll('\r\n', '\n');

test('the alias move has its clean-up in place before it changes DNS, and undoes the move if the clean-up fails', () => {
  const step = deployWorkflow.slice(deployWorkflow.indexOf('- name: Move and attach'), deployWorkflow.indexOf('- name: Verify production certificates'));
  assert.ok(step.indexOf('trap finish_alias_move EXIT') < step.indexOf('alias-verification-upsert.json'));
  const body = step.slice(step.indexOf('finish_alias_move() {'), step.indexOf('trap finish_alias_move EXIT')).replace(/^ {10}/gmu, '');
  const script = `set -euo pipefail\nmoved=1; complete="$DONE"; RUNNER_TEMP="$FIXTURE_PATH"
rollback_aliases() { if [[ "$complete" != 1 ]]; then echo rolled-back; fi; }
restore_verification_records() { echo restored; [[ "$RESTORE" = ok ]]; }
${body}\ntrap finish_alias_move EXIT\nexit "$CODE"`;
  for (const [DONE, RESTORE, CODE, status, output] of [
    ['1', 'ok', '0', 0, 'restored'], ['1', 'bad', '0', 1, 'restored rolled-back'], ['0', 'ok', '7', 7, 'rolled-back restored'],
  ]) sandbox((dir) => {
    const result = runShell(script, dir, { DONE, RESTORE, CODE });
    assert.equal(result.status, status, result.stderr);
    assert.equal(result.stdout.trim().split('\n').join(' '), output);
  });
});

test('a release stops when web DNS points to a target it does not know', () => {
  const start = deployWorkflow.indexOf("jq -e --arg a \"$target_domain\"");
  const guard = deployWorkflow.slice(start, deployWorkflow.indexOf(' >/dev/null ||', start)).replace(/^ {10}/gmu, '');
  const alias = (DNSName) => ({ Name: 'www.example.org.', Type: 'A', AliasTarget: { DNSName } });
  for (const [records, known] of [
    [[], true], [[alias('target.cloudfront.net.')], true], [[alias('Source.cloudfront.net.')], true],
    [[{ Type: 'CNAME', ResourceRecords: [{ Value: 'source.cloudfront.net' }] }], true],
    [[alias('target.cloudfront.net.'), alias('other.example.net.')], false], [[{ Type: 'A', ResourceRecords: [{ Value: '192.0.2.1' }] }], false],
  ]) sandbox((dir) => {
    writeFileSync(join(dir, 'web-records-before.json'), JSON.stringify(records));
    const result = runShell(`RUNNER_TEMP="$FIXTURE_PATH"; ${guard}`, dir, { target_domain: 'target.cloudfront.net', source_domain: 'source.cloudfront.net', bridge_known: '' });
    assert.equal(result.status === 0, known, `${JSON.stringify(records)} ${result.stderr}`);
  });
});
