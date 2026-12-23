// Tests sync.js merge rules with simulated devices and an in-memory server.
// Run: node backend/sync-merge-test.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
// The demo ships without a backend (empty CFG). The test uses the in-memory server below.
const SRC = fs.readFileSync(path.join(__dirname, '..', 'sync.js'), 'utf8')
  .replace("clientId: ''", "clientId: 'test'").replace("api: ''", "api: 'https://test.invalid'");
const server = {};
const wait = ms => new Promise(r => setTimeout(r, ms));

function makeDevice() {
  const store = {};
  const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); },
               removeItem: k => { delete store[k]; } };
  const stub = new Proxy(function () {}, { get: (t, p) => p === 'readyState' ? 'complete' : stub,
                                           apply: () => stub, construct: () => stub });
  const fetch = async (url, opt) => {
    const p = url.replace(/^https:\/\/[^/]+/, ''); let body = {};
    if (opt.method === 'GET') body = { devices: JSON.parse(JSON.stringify(server)) };
    else if (opt.method === 'PUT') server[decodeURIComponent(p.split('/').pop())] = JSON.parse(opt.body);
    return { ok: true, status: 200, json: async () => body };
  };
  const ctx = { location: { protocol: 'https:', pathname: '/x', search: '', reload: () => {} },
                localStorage: ls, sessionStorage: ls, document: stub, fetch, console, atob: s => Buffer.from(s, 'base64').toString('binary'),
                setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => 0,
                crypto: { randomUUID: () => Math.random().toString(16).slice(2) + '-0000-0000' } };
  ctx.window = ctx; ctx.addEventListener = () => {};
  vm.createContext(ctx);
  ls.setItem('cpSyncAuth', JSON.stringify({ email: 'x', access: 't', exp: Date.now() + 1e9, refresh: 'r' }));
  vm.runInContext(SRC, ctx);
  return { sync: () => ctx.CertPrepSync.syncNow(),
           get: k => JSON.parse(store[k] || 'null'), set: (k, v) => ls.setItem(k, JSON.stringify(v)) };
}
function answer(d, key, ok) {
  const h = d.get('sapQuizHistory') || {};
  h[key] = h[key] || { correct: 0, wrong: 0, section: 's3' };
  ok ? h[key].correct++ : h[key].wrong++;
  d.set('sapQuizHistory', h);
  const ev = d.get('sapQuizEvents') || [];
  ev.push({ t: Date.now() + Math.random(), ok });
  d.set('sapQuizEvents', ev);
}

(async () => {
  const phone = makeDevice(), laptop = makeDevice(); await wait(30);
  answer(laptop, 'Q1', true); answer(laptop, 'Q1', false); laptop.set('sapQuizBookmarks', ['Q1']);
  answer(phone, 'Q2', true); phone.set('sapQuizBookmarks', ['Q2']);
  phone.set('sapMockExamHistory', [{ date: '2026-11-01T10:00:00Z', score: 70 }]);
  await laptop.sync(); await phone.sync(); await laptop.sync();
  for (const d of [phone, laptop]) {
    assert.deepStrictEqual(d.get('sapQuizHistory').Q1, { correct: 1, wrong: 1, section: 's3' });
    assert.deepStrictEqual(d.get('sapQuizHistory').Q2, { correct: 1, wrong: 0, section: 's3' });
    assert.strictEqual(d.get('sapQuizEvents').length, 3);
    assert.strictEqual(d.get('sapMockExamHistory').length, 1);
    assert.deepStrictEqual([...d.get('sapQuizBookmarks')].sort(), ['Q1', 'Q2']);
  }
  console.log('1. first sync merges both devices: ok');

  answer(phone, 'Q1', true); answer(laptop, 'Q1', true);
  await phone.sync(); await laptop.sync(); await phone.sync(); await phone.sync(); await laptop.sync();
  for (const d of [phone, laptop]) {
    assert.deepStrictEqual(d.get('sapQuizHistory').Q1, { correct: 3, wrong: 1, section: 's3' });
    assert.strictEqual(d.get('sapQuizEvents').length, 5);
  }
  console.log('2. offline answers on both devices add up, no double counting: ok');

  await wait(5); phone.set('sapQuizBookmarks', ['Q2']);
  await phone.sync(); await laptop.sync(); await phone.sync();
  for (const d of [phone, laptop]) assert.deepStrictEqual(d.get('sapQuizBookmarks'), ['Q2']);
  console.log('3. bookmark removal syncs: ok');

  const tablet = makeDevice(); await wait(30); await tablet.sync();
  assert.deepStrictEqual(tablet.get('sapQuizHistory').Q1, { correct: 3, wrong: 1, section: 's3' });
  assert.deepStrictEqual(tablet.get('sapQuizBookmarks'), ['Q2']);
  console.log('4. new device downloads everything: ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
