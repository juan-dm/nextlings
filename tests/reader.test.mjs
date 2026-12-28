// The reader: turns the text that an AI wrote into tasks for the map.
// An AI can stop halfway, repeat itself or use odd words. The map may never break on that, and never guess.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../nextlings/reader.js';

const Reader = globalThis.NextlingsReader;

/** A made-up answer of an AI. Each task is [title, nest, status, numbers of the tasks before it, extra lines]. */
const answer = (tasks, { nests = 'Plan | Design | Build | Test | Launch', chat = 'Order page' } = {}) =>
  `NEXTLINGS MAP 2\nPROJECT: Bike shop\n${nests ? `NESTS: ${nests}\n` : ''}CHAT: ${chat}\n\n` +
  tasks.map(([title, nest, status = 'not started', after, extra], i) =>
    `TASK ${i + 1}: ${title}\nSTAGE: ${nest}\nSTATUS: ${status}\nKIND: make\n${after ? `AFTER: ${after}\n` : ''}NOTE: n\n${extra ? extra + '\n' : ''}`).join('\n') +
  '\nEND OF MAP';
/** One or more answers, each from its own chat, on one map. */
const map = (...answers) =>
  Reader.project(answers.reduce((chats, text, i) => [...chats, Reader.chat(Reader.letter(chats), text, 1000 + i)], []), []);
const titles = x => x.tasks.map(t => t.title).join(', ');
const nests = p => p.stops.map(s => s.name).join(' | ');

const SHOP = answer([['Choose the bikes', 'Plan', 'done'], ['Draw the page', 'Design', 'working', '1'], ['Build the page', 'Build', 'not started', '2']]);

// ---- one answer ----
test('reads the tasks, their nest, their status and their order', () => {
  const p = map(SHOP);
  assert.equal(p.name, 'Bike shop');
  assert.equal(titles(p), 'Choose the bikes, Draw the page, Build the page');
  assert.deepEqual(p.tasks.map(t => t.stop), [0, 1, 2]);
  assert.deepEqual(p.tasks.map(t => t.state), ['done', 'working', 'not started']);
  assert.deepEqual(p.tasks[2].needs, ['a2']);
});
test('a question, a suggestion and what was not checked arrive on the map', () => {
  const p = map(answer([
    ['Choose how people pay', 'Build', 'needs me', '', 'QUESTION: Online or in the shop?\nOPTIONS: Online | In the shop\nSUGGESTION: In the shop\nCAREFUL: This costs money.'],
    ['Build the page', 'Build', 'done', '', 'CHECKED: Three test orders.\nNOT CHECKED: A phone.'],
  ]));
  assert.equal(p.tasks[0].ask.q, 'Online or in the shop?');
  assert.equal(p.tasks[0].ask.yes, 'In the shop');
  assert.equal(p.tasks[0].ask.sure.text, 'This costs money.');
  assert.equal(p.tasks[1].proof.checks[0].what, 'Three test orders.');
  assert.deepEqual(p.tasks[1].proof.not, ['A phone.']);
});
test('plain talk gives no tasks', () => {
  assert.equal(Reader.read('Sure! We did a lot.\n- Task one is done').tasks.length, 0);
});
test('markdown and Windows line ends do not matter', () => {
  const r = Reader.read('**PROJECT:** Bike shop\r\n\r\n### **TASK 1: Do it**\r\n- **STATUS:** Done.\r\n- **STAGE:** Build\r\nEND OF MAP');
  assert.equal(r.PROJECT, 'Bike shop');
  assert.equal(titles(r), 'Do it');
  assert.equal(r.tasks[0].status, 'done');
});
test('an answer that stops halfway is noticed, and can be finished under it', () => {
  const half = SHOP.slice(0, SHOP.indexOf('TASK 3') + 30);
  assert.equal(Reader.read(half).ended, false);
  const whole = Reader.read(half + '\n\n' + SHOP.slice(SHOP.indexOf('TASK 3')));
  assert.equal(whole.ended, true);
  assert.equal(titles(whole), 'Choose the bikes, Draw the page, Build the page');
});
test('our own form and example are not read as tasks', () => {
  const message = Reader.message();
  assert.equal(Reader.read(message).tasks.length, 0);
  assert.equal(titles(Reader.read(message + '\n\nHere it is:\n\n' + SHOP)), 'Choose the bikes, Draw the page, Build the page');
});
test('two different tasks with the same number both stay, a repeated one is there once', () => {
  const task = title => `TASK 1: ${title}\nSTAGE: Build\nSTATUS: done\n\n`;
  assert.equal(Reader.read(task('Make the page') + task('Call the baker') + 'END OF MAP').tasks.length, 2);
  assert.equal(Reader.read(task('Make the page') + task('Make the page') + 'END OF MAP').tasks.length, 1);
});
test('tasks that wait in a circle: one of them can start', () => {
  const p = map(answer([['A', 'Build', 'not started', 2], ['B', 'Build', 'not started', 3], ['C', 'Build', 'not started', 1]]));
  assert.ok(p.tasks.some(t => t.needs.length === 0));
});
test('a huge answer is cut to a map that still works', () => {
  const p = map(answer(Array.from({ length: 300 }, (_, i) => ['Task ' + i, 'Build', 'done', '', 'DETAILS: ' + 'x'.repeat(2000)])));
  assert.ok(p.tasks.length > 0 && p.tasks.length <= Reader.MAX.tasks);
});

// ---- nests that fit the project ----
test('a trip gets its own nests', () => {
  const p = map(answer([['Pick a city', 'Ideas'], ['Buy tickets', 'Book'], ['Fly', 'Go!']], { nests: 'Ideas | Book | Pack | Go' }));
  assert.equal(nests(p), 'Ideas | Book | Pack | Go');
  assert.deepEqual(p.tasks.map(t => t.stop), [0, 1, 3]);
});
test('a map without the line keeps the five nests for software', () => {
  assert.equal(nests(map(answer([['A', 'Plan'], ['B', 'Launch']], { nests: '' }))), 'Plan | Design | Build | Test | Launch');
});
test('other languages work', () => {
  const p = map(answer([['出発する', '出発']], { nests: '計画 | 予約 | 出発' }));
  assert.equal(nests(p), '計画 | 予約 | 出発');
  assert.equal(p.tasks[0].stop, 2);
});

// ---- several chats on one map ----
test('the same piece of work in two chats is one task', () => {
  const p = map(answer([['Build the page', 'Build', 'working']]), answer([['Make the order page', 'Build', 'done', '', 'SAME AS: A1']], { chat: 'Second' }));
  assert.equal(p.tasks.length, 1);
  assert.equal(p.tasks[0].state, 'done');
});
for (const [first, second, shown] of [
  ['done', 'working', 'done'],
  ['done', 'not started', 'done'],
  ['needs me', 'not started', 'needs me'],
  ['done', 'needs me', 'needs me'],
  ['stuck', 'done', 'done'],
]) {
  test(`one chat says "${first}", a later one "${second}": the map shows "${shown}" and says so`, () => {
    const p = map(answer([['Build the page', 'Build', first]]), answer([['Build the page', 'Build', second]], { chat: 'Second' }));
    assert.equal(p.tasks.length, 1);
    assert.equal(p.tasks[0].state, shown);
    assert.match(p.tasks[0].full, /do not agree/);
  });
}
test('a task keeps its number when its chat is read again, so an answer stays with its question', () => {
  const before = Reader.chat('A', SHOP, 1);
  const after = Reader.chat('A', answer([['Call the supplier', 'Plan', 'done'], ['Choose the bikes', 'Plan', 'done'], ['Draw the page', 'Design', 'done']]), 2, before);
  assert.deepEqual(after.ids.slice(1), before.ids.slice(0, 2));
  assert.ok(!before.ids.includes(after.ids[0]));
});
