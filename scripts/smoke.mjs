import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../dist/cli.mjs', import.meta.url));
const output = execFileSync(process.execPath, [cli, '9', '17'], { encoding: 'utf8' });
assert.equal(output.trim(), '480 minutes');
console.log('Build smoke test passed');
