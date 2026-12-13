import { describe, expect, it } from 'vitest';

import { pnpmInvocation } from '../scripts/exec.mjs';

const NODE = '/usr/bin/node';

describe('pnpmInvocation', () => {
  it('falls back to pnpm on PATH when npm_execpath is unset', () => {
    expect(pnpmInvocation(undefined, NODE)).toEqual({ command: 'pnpm', args: [] });
    expect(pnpmInvocation('', NODE)).toEqual({ command: 'pnpm', args: [] });
  });

  it.each(['pnpm.cjs', 'pnpm.mjs', 'pnpm.js'])(
    'runs a JavaScript npm_execpath (%s) through node',
    (file) => {
      const execPath = `/opt/pnpm/bin/${file}`;
      expect(pnpmInvocation(execPath, NODE)).toEqual({ command: NODE, args: [execPath] });
    }
  );

  it('runs a native npm_execpath directly (pnpm 12 ships a native binary)', () => {
    const execPath = '/home/u/.local/share/pnpm/.tools/pnpm/12.29.0/node_modules/pnpm/pnpm';
    expect(pnpmInvocation(execPath, NODE)).toEqual({ command: execPath, args: [] });
  });

  it('runs a Windows native npm_execpath directly', () => {
    const execPath = 'C:\\pnpm\\pnpm.exe';
    expect(pnpmInvocation(execPath, NODE)).toEqual({ command: execPath, args: [] });
  });
});
