import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const env = { ...process.env, PORTFOLIO_LOCAL_PREVIEW: 'true', PORTFOLIO_URL: '' };
const node = process.execPath;
const next = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url));

for (const args of [[next, 'build'], ['scripts/complete-export.mjs', 'out-local'], ['scripts/serve.mjs', '--local']]) {
  const { status, error } = spawnSync(node, args, { env, stdio: 'inherit' });
  if (error) throw error;
  if (status !== 0) process.exit(status ?? 1);
}
