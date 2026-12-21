// Runs ./build against stub `curl` and `astro` commands to check its error
// handling without touching the network or running a real build.
import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { chmodSync, cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const cache = '.astro-indexnow-cache.json';
let dir: string;

function stub(name: string, body: string) {
    const file = join(dir, 'bin', name);
    writeFileSync(file, `#!/usr/bin/env bash\n${body}\n`);
    chmodSync(file, 0o755);
}

// Behaves like real curl: without -f an HTTP error page is saved and the exit
// code is 0; with -f nothing is saved and the exit code is 22.
function stubCurl(status: 200 | 404) {
    stub(
        'curl',
        `out=""; fail=0
while [[ $# -gt 0 ]]; do
    case "$1" in
        -o) out="$2"; shift ;;
        -O) out="${cache}" ;;
        -*f*) fail=1 ;;
    esac
    shift
done
if [[ ${status} == 404 ]]; then
    [[ $fail == 1 ]] && exit 22
    echo "<html>404</html>" > "$out"
    exit 0
fi
echo '{"https://metacyclopedia.github.io/":"sha256:x"}' > "$out"`
    );
}

function stubAstro(exitCode: number) {
    stub('astro', `mkdir -p dist; exit ${exitCode}`);
}

function runBuild(env: Record<string, string> = {}) {
    return Bun.spawnSync(['bash', join(dir, 'build')], {
        cwd: dir,
        env: { PATH: `${join(dir, 'bin')}:${process.env.PATH}`, ...env },
    });
}

beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'build-test-'));
    mkdirSync(join(dir, 'bin'));
    mkdirSync(join(dir, 'public'));
    cpSync(join(import.meta.dir, '..', 'build'), join(dir, 'build'));
});

afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
});

describe('build script', () => {
    test('fails when astro build fails', () => {
        stubCurl(200);
        stubAstro(1);
        expect(runBuild().exitCode).not.toBe(0);
    });

    test('copies the downloaded IndexNow cache into dist', () => {
        stubCurl(200);
        stubAstro(0);
        expect(runBuild().exitCode).toBe(0);
        expect(JSON.parse(readFileSync(join(dir, 'dist', cache), 'utf8'))).toBeObject();
    });

    test('does not keep an error page as the IndexNow cache', () => {
        stubCurl(404);
        stubAstro(0);
        expect(runBuild().exitCode).toBe(0);
        expect(existsSync(join(dir, cache))).toBe(false);
        expect(existsSync(join(dir, 'dist', cache))).toBe(false);
    });

    test('writes the IndexNow key file once', () => {
        stubCurl(200);
        stubAstro(0);
        const key = 'a'.repeat(32);
        runBuild({ INDEXNOW_KEY: key });
        expect(runBuild({ INDEXNOW_KEY: key }).exitCode).toBe(0);
        expect(readFileSync(join(dir, 'public', `${key}.txt`), 'utf8')).toBe(`${key}\n`);
    });
});
