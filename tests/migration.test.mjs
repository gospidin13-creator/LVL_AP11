import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseBotCommand, escapeHtml } from '../tgcloud/lib/text.js';

test('parseBotCommand accepts commands with an optional bot username', () => {
  assert.equal(parseBotCommand('/start'), 'start');
  assert.equal(parseBotCommand('/help@fitbot_test'), 'help');
  assert.equal(parseBotCommand('hello'), null);
  assert.equal(parseBotCommand(undefined), null);
});

test('escapeHtml escapes markup characters', () => {
  assert.equal(escapeHtml(`<script a="b">'x' & y</script>`), '&lt;script a=&quot;b&quot;&gt;&#39;x&#39; &amp; y&lt;/script&gt;');
});

test('starter does not enable static hosting before API parity', async () => {
  const config = await readFile(new URL('../tgcloud.jsonc', import.meta.url), 'utf8');
  assert.match(config, /"static"\s*:\s*false/);
});
