import { exec, pnpmInvocation } from './exec.mjs';

const stagedFiles = exec('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR'])
  .split('\n')
  .map((file) => file.trim())
  .filter(Boolean);

if (stagedFiles.length === 0) {
  process.exit(0);
}

const pnpm = pnpmInvocation(process.env.npm_execpath, process.execPath);

exec(pnpm.command, [...pnpm.args, 'exec', 'secretlint', ...stagedFiles], {
  stdio: 'inherit',
});
