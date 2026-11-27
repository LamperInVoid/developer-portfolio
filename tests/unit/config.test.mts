import test from 'node:test';
import assert from 'node:assert/strict';
import { approvedUrl, statistics } from '../../src/data/profile.ts';

test('URL configuration omits blank, untrusted and credential-bearing links', () => {
  for (const value of [undefined, '', 'not a URL', 'javascript:alert(1)', 'http://github.com/magesh', 'https://github.com.evil.test/link', 'https://github.com/', 'https://a:b@github.com/link']) {
    assert.equal(approvedUrl(value, 'github.com'), undefined);
  }
  assert.equal(approvedUrl('https://github.com/example', 'github.com'), 'https://github.com/example');
});

test('public statistics document their evidence and scope', () => {
  for (const entry of statistics) assert.ok(entry.evidence);
  assert.match(statistics.find(({ value }) => value === '87.6%')?.evidence ?? '', /simulated instruments/);
});
