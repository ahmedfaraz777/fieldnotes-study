const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer } = require('../server');

let server;
let origin;
before(async () => {
  server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});
after(() => new Promise(resolve => server.close(resolve)));

test('homepage links the style sheet and application module', async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href="\/static\/style.css"/);
  assert.match(html, /src="\/static\/app.js"/);
});

test('all browser assets are served with the correct content types', async () => {
  for (const [name, mime] of [['style.css', 'text/css'], ['app.js', 'text/javascript'], ['decks.js', 'text/javascript']]) {
    const response = await fetch(origin + '/static/' + name);
    assert.equal(response.status, 200);
    assert.ok(response.headers.get('content-type').startsWith(mime));
    assert.ok((await response.text()).length > 0);
  }
});

test('private project files and unsupported methods are rejected', async () => {
  assert.equal((await fetch(origin + '/.git/config')).status, 404);
  assert.equal((await fetch(origin, { method: 'POST' })).status, 405);
});
