const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const routes = new Map([
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ['/static/style.css', ['static/style.css', 'text/css']],
  ['/static/app.js', ['static/app.js', 'text/javascript']],
  ['/static/decks.js', ['static/decks.js', 'text/javascript']]
]);

function createServer() {
  return http.createServer(async (req, res) => {
    const route = routes.get(req.url.split('?')[0]);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    if (!route) {
      res.writeHead(404).end('Page not found');
      return;
    }
    try {
      const data = await fs.readFile(path.join(__dirname, route[0]));
      res.writeHead(200, {
        'Content-Type': route[1] + '; charset=utf-8',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(500).end('Could not load this page');
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 4173);
  createServer().listen(port, process.env.HOST || '0.0.0.0', () => {
    console.log('Fieldnotes is running on port ' + port);
  });
}

module.exports = { createServer };

