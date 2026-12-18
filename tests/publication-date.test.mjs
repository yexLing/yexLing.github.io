import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/i18n/ui.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { formatDate } = await import(`data:text/javascript;base64,${Buffer.from(javascript).toString('base64')}`);

test('date-only publication metadata displays the same day across host time zones', () => {
  const original = process.env.TZ;
  try {
    for (const tz of ['America/Los_Angeles', 'Asia/Shanghai', 'UTC']) {
      process.env.TZ = tz;
      assert.equal(formatDate('zh', new Date('2026-09-18')), '2026年9月18日');
      assert.equal(formatDate('en', new Date('2026-09-18')), 'Sep 18, 2026');
    }
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});
