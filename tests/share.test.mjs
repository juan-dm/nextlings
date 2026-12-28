// Sharing a map: what leaves your computer, and what a link from a stranger can do.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import '../nextlings/reader.js';

const Reader = globalThis.NextlingsReader;
const PRIVATE = `NEXTLINGS MAP 2
PROJECT: Bike shop
GOAL: secret-goal
NESTS: Plan | Build
CHAT: Order page
MISSING: secret-missing

TASK 1: Build the page
STAGE: Build
STATUS: done
KIND: make
NOTE: The page works.
EVIDENCE: secret-quote
RESULT: https://example.com/secret-link
CHECKED: Three test orders.
NOT CHECKED: A phone.
NOTES TO MYSELF: secret-unknown-line

END OF MAP`;

test('a shared map leaves out quotes, links to results, the goal and unknown lines', () => {
  const shared = Reader.outline(Reader.chat('A', PRIVATE, 0));
  assert.doesNotMatch(shared, /secret/);
  for (const kept of ['Build the page', 'The page works.', 'CHECKED: Three test orders.', 'NOT CHECKED: A phone.']) assert.ok(shared.includes(kept), kept);
});
test('what others get reads as the same tasks', () => {
  const shared = Reader.read(Reader.outline(Reader.chat('A', PRIVATE, 0)));
  assert.equal(shared.ended, true);
  assert.deepEqual(shared.tasks.map(t => [t.title, t.status]), [['Build the page', 'done']]);
});
test('a map survives the trip through the address of the share page', async () => {
  const text = PRIVATE + ' é 計画 🐣';
  assert.equal(await Reader.unzip(await Reader.zip(text)), text);
});
test('a small address that unfolds into something huge is refused', async () => {
  await assert.rejects(Reader.unzip(await Reader.zip('x'.repeat(2e6))), /too big/);
});
test('code in a map is shown as text and never becomes part of the page', () => {
  const window = {}, bundle = new URL('../nextlings/design-system/components/bundle.js', import.meta.url);
  vm.runInNewContext(fs.readFileSync(bundle, 'utf8'), { window, document: {} });
  const attack = '<img src=x onerror=alert(1)>';
  const project = Reader.people([Reader.chat('A', PRIVATE.replace('Build the page', attack).replace('The page works.', attack), 0)], window.Nextlings.sample.agents);
  const place = { classList: { add() {} } }; // stands in for a part of the page
  window.Nextlings.RoadmapTask(place, project.tasks[0], 'done');
  assert.ok(place.innerHTML.includes('&lt;img'));
  assert.doesNotMatch(place.innerHTML, /<img/);
  window.Nextlings.SpeechBubble(place, project.tasks[0].id, project);
  assert.ok(place.innerHTML.includes('&lt;img'));
  assert.doesNotMatch(place.innerHTML, /<img/);
});
