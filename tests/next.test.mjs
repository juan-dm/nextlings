// The rules behind "Next": which one thing to do now, what comes after it, and which chats are safe to close.
// The main order was agreed in plain words before the code was written. The odd situations were added later.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// bundle.js is written for a browser. The rules in it need no page, so an empty one is enough
const window = {};
const bundle = new URL('../nextlings/design-system/components/bundle.js', import.meta.url);
vm.runInNewContext(fs.readFileSync(bundle, 'utf8'), { window, document: {} });
const Nextlings = window.Nextlings;

// Small helpers, so that a whole project fits on one line. Every task gets its own chick, unless it says otherwise
const project = (...tasks) => ({ tasks, agents: [], stops: [] });
const working = (id, more) => ({ id, by: id, title: id, ...more });
const asks = (id, more) => ({ id, by: id, title: id, ask: { q: '?', yes: 'y', then: 't' }, ...more });
const putOff = (id, more) => asks(id, { ask: { q: '?', yes: 'y', then: 't', answer: 'later' }, ...more });
const done = (id, more) => ({ id, by: id, title: id, done: true, ...more });
const stuck = (id, more) => ({ id, by: id, title: id, stuck: { why: 'w', fix: 'f', then: 't' }, ...more });
const waits = (id, ...needs) => ({ id, by: 'chick-' + id, title: id, needs });
// a task on your own map, where a real AI has to be asked to start
const planned = (id, ...needs) => ({ ...waits(id, ...needs), chat: 'c', state: 'not started' });

/** What the rules say about a project, as plain names. */
function next(p) {
  const r = Nextlings.next(p);
  return { now: r.now ? r.now.task.id : null, after: r.after ? r.after.task.id : null, close: r.close.map(t => t.id).join(' ') };
}
function check(name, p, expected) {
  test(name, () => {
    const got = next(p);
    for (const key of Object.keys(expected)) assert.equal(got[key], expected[key], key);
  });
}

// ---- the order ----
check('the sample starts with the stuck task that holds up the most', Nextlings.sample, { now: 'empty', after: 'login' });
check('a question that stops work comes before finished work to check',
  project(done('c', { check: true }), waits('x', 'c'), waits('y', 'x'), waits('z', 'y'), asks('a')), { now: 'a', after: 'c' });
check('finished work to check comes before the things that can wait',
  project(asks('side', { side: true }), done('u', { thread: 't1' }), done('c', { check: true }), waits('x', 'c')), { now: 'c', after: 'side' });
check('two questions: the one with the longest chain behind it goes first',
  project(asks('A'), waits('a1', 'A'), waits('a2', 'A'), asks('B'), waits('b1', 'B'), waits('b2', 'b1'), waits('b3', 'b2')), { now: 'B', after: 'A' });
check('the same number behind them: the one that waited longest goes first',
  project(asks('n'), waits('n1', 'n'), asks('old', { since: 100 }), waits('o1', 'old'), asks('new', { since: 200 }), waits('w1', 'new')), { now: 'old', after: 'new' });
check('a task that two others share is counted once',
  project(asks('A'), waits('l', 'A'), waits('r', 'A'), waits('e', 'l', 'r'), asks('B', { since: 1 }), waits('1', 'B'), waits('2', '1'), waits('3', '2')), { now: 'B', after: 'A' });
check('a side task you said yes to counts as real work: stuck for longer, it goes first',
  project(asks('a'), stuck('s', { side: true, since: 1, ask: { q: '?', yes: 'y', then: 't', answer: 'yes' } })), { now: 's', after: 'a' });

// ---- putting something off ----
check('a question you put off moves down',
  project(putOff('L'), waits('x', 'L'), waits('y', 'x'), waits('z', 'y'), asks('a')), { now: 'a', after: 'L' });
check('it stays quiet while somebody is working', project(putOff('L'), waits('x', 'L'), working('w')), { now: null, after: 'L' });
check('it comes back when nobody is working', project(putOff('L'), waits('x', 'L')), { now: 'L', after: null });

// ---- nothing to do, and odd projects ----
check('somebody works and nothing needs you', project(working('w'), waits('x', 'w')), { now: null, after: null });
check('a question that cannot be answered yet is not asked', project(working('w'), asks('a', { needs: ['w'] })), { now: null });
check('tasks that wait for each other do not hang the page', project(asks('A'), waits('l', 'r', 'A'), waits('r', 'l')), { now: 'A' });
check('an empty project', project(), { now: null, after: null, close: '' });

// ---- which chats are safe to close ----
check('only a chat whose work is finished, seen and checked is safe to close',
  project(done('ok', { thread: 't1', viewed: true }), done('unseen', { thread: 't2' }), done('to-check', { thread: 't3', check: true, viewed: true }),
    done('shared', { thread: 't4', viewed: true }), working('w', { thread: 't4' }), done('closed', { thread: 't5', viewed: true, closed: true }), stuck('st', { thread: 't6' })),
  { now: 'st', after: 'to-check', close: 'ok' });
check('what you ticked off yourself counts as seen', project(done('m', { mine: true, thread: 't1', check: true })), { now: null, close: 'm' });
check('a task without a chat gives nothing to close', project(done('m', { viewed: true })), { now: null, close: '' });

// ---- a project that is only a plan: name the task to start with ----
check('the task that most others wait for is the start',
  project(done('d', { chat: 'c', viewed: true }), planned('a', 'd'), planned('b', 'd'), waits('b1', 'b'), waits('b2', 'b1'), waits('a1', 'a')), { now: 'b' });
check('the same number: the order of the plan', project(planned('a'), planned('b')), { now: 'a' });
check('no start while somebody works', project({ ...planned('w'), state: 'working' }, planned('a')), { now: null });
check('a question goes before a start', project(planned('a'), waits('x', 'a'), waits('y', 'a'), asks('q', { chat: 'c', state: 'needs me' })), { now: 'q' });
check('a stuck task goes before a start', project(planned('a'), waits('x', 'a'), stuck('t', { chat: 'c', state: 'stuck' })), { now: 't' });
check('an answer you still have to paste goes before a start',
  project(planned('a'), asks('q', { chat: 'c', state: 'needs me', ask: { q: '?', yes: 'y', then: 't', answer: 'yes' } })), { now: null });
check('something for later is not a start', project({ ...planned('l'), side: true }), { now: null });
check('tasks in a circle give no start', project(planned('a', 'b'), planned('b', 'a')), { now: null });
check('in the sample the chicks start by themselves', project(waits('a')), { now: null });
