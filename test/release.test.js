// Invalid release messages must stop before any git operation or publication.
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { allowedSeconds, totalSeconds } from '../tools/release-time.js';
import { ROOT, assert } from './helpers.js';

function attempt(args) {
  const directory = mkdtempSync(join(tmpdir(), 'eyemind-release-test-'));
  const calls = join(directory, 'calls');
  try {
    const git = join(directory, 'git');
    writeFileSync(git, '#!/bin/sh\nprintf "%s\\n" "$*" >> "$RELEASE_TEST_GIT_CALLS"\nexit 97\n');
    chmodSync(git, 0o755);
    const result = spawnSync('bash', [join(ROOT, 'release'), ...args], { encoding: 'utf8',
      env: { ...process.env, PATH: directory + delimiter + process.env.PATH, RELEASE_TEST_GIT_CALLS: calls } });
    return { ...result, touchedGit: existsSync(calls) };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

// Run a copy with command stubs: no real Git operation or publication can
// happen, but the release ordering and failure handling are exercised.
function simulatedRelease({ failEarl = false, slowRuns = 0 } = {}) {
  const directory = mkdtempSync(join(tmpdir(), 'eyemind-release-flow-'));
  const trace = join(directory, 'trace');
  try {
    cpSync(join(ROOT, 'release'), join(directory, 'release'));
    for (const [name, body] of Object.entries({
      git: 'exit 0\n',
      npm: 'if [ "$1" = version ]; then printf "v9.9.9\\n"; fi\n' +
        'if [ "$*" = "test -- w3c" ] && [ "$RELEASE_TEST_FAIL_EARL" = 1 ]; then exit 23; fi\n',
      node: 'if [ "$1" = tools/release-time.js ]; then\n' +
        '  [ "$(grep -c release-time "$RELEASE_TEST_TRACE")" -gt "$RELEASE_TEST_SLOW_RUNS" ]; exit\nfi\n',
      'systemd-run': 'exit 1\n',
    })) {
      const path = join(directory, name);
      writeFileSync(path, `#!/bin/sh\nprintf '%s\\n' "${name} $*" >> "$RELEASE_TEST_TRACE"\n${body}`);
      chmodSync(path, 0o755);
    }
    const result = spawnSync('bash', [join(directory, 'release'), 'patch', 'Add native proofs and test-suite reports'], {
      encoding: 'utf8', env: { ...process.env, PATH: directory + delimiter + process.env.PATH,
        RELEASE_TEST_TRACE: trace, RELEASE_TEST_FAIL_EARL: failEarl ? '1' : '0', RELEASE_TEST_SLOW_RUNS: String(slowRuns) },
    });
    return { ...result, calls: readFileSync(trace, 'utf8').trim().split('\n') };
  } finally { rmSync(directory, { recursive: true, force: true }); }
}

export const tests = {
  'empty release messages stop before git'() {
    for (const args of [[], ['patch'], ['minor', '   ']]) {
      const result = attempt(args);
      assert.equal(result.status, 1);
      assert.match(result.stderr, /descriptive release message/);
      assert.equal(result.touchedGit, false);
    }
  },
  'version-only release messages stop before git'() {
    for (const message of ['Release v0.7.2', 'v0.7.2', '0.7.2', 'Release v0.7.2: ']) {
      const result = attempt(['patch', message]);
      assert.equal(result.status, 1);
      assert.match(result.stderr, /descriptive release message/);
      assert.equal(result.touchedGit, false);
    }
  },
  'descriptive release messages reach the normal clean-tree checks'() {
    for (const message of ['Align navigation and broaden conformance coverage', 'Release v0.7.2: improve conformance']) {
      const result = attempt(['patch', message]);
      assert.equal(result.touchedGit, true);
      assert.doesNotMatch(result.stderr, /supply a descriptive release message/);
      assert.notEqual(result.status, 0);
    }
  },
  'release refreshes EARL after the version bump and before committing and publishing'() {
    const result = simulatedRelease();
    assert.equal(result.status, 0, result.stderr);
    const calls = result.calls;
    const full = calls.indexOf('npm test');
    const bump = calls.indexOf('npm version patch --no-git-tag-version');
    const synced = calls.indexOf('node tools/version.js --check');
    const earl = calls.indexOf('npm test -- w3c');
    const commit = calls.findIndex((line) => line.startsWith('git commit '));
    const push = calls.indexOf('git push --atomic origin main v9.9.9');
    assert.ok(full >= 0 && bump > full && synced > bump && earl > synced && commit > earl && push > commit);
  },
  'a failed release EARL check prevents the release commit, tag and push'() {
    const result = simulatedRelease({ failEarl: true });
    assert.equal(result.status, 23, result.stderr);
    assert.ok(result.calls.includes('npm test -- w3c'));
    assert.ok(!result.calls.some((line) => /^git (commit|tag|push) /.test(line)));
  },
  'a slow test run is repeated once, and a second one stops the release before the version bump'() {
    const count = (result, call) => result.calls.filter((line) => line === call).length;
    const busy = simulatedRelease({ slowRuns: 1 });
    assert.equal(busy.status, 0, busy.stderr);
    assert.equal(count(busy, 'npm test'), 2);
    assert.equal(count(busy, 'git push --atomic origin main v9.9.9'), 1);
    const slow = simulatedRelease({ slowRuns: 2 });
    assert.equal(slow.status, 1, slow.stderr);
    assert.match(slow.stderr, /still too slow, so nothing is released/);
    assert.equal(count(slow, 'npm test'), 2);
    assert.ok(!slow.calls.some((line) => /^(npm version|git (commit|tag|push)) /.test(line)));
  },
  'the allowed test time follows the median of the latest releases'() {
    assert.equal(totalSeconds('| **Total** | **18224** | **18204** | **99.9% ok** | **395.96 s** |\n'), 395.96);
    assert.equal(totalSeconds('no table'), undefined);
    assert.equal(allowedSeconds([396, 248, 268, 272, 274]), 340);
    assert.equal(allowedSeconds([200, 400]), 250);
  },
};
