import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const local = process.argv.includes('--local');
const root = resolve(local ? 'out-local' : 'out');
const localAssets = new Map([
  ['/resume/TN_Magesh_ATS_Resume.pdf', resolve('.private/resume-public-copy.pdf')],
  ['/images/projects/smc.webp', resolve('.private/smc-public-copy.webp')],
]);
const types = {
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.xml': 'application/xml', '.pdf': 'application/pdf', '.webp': 'image/webp',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!path.startsWith(root + sep)) {
      response.writeHead(400).end();
      return;
    }
    const source = (local && localAssets.get(pathname)) || path;
    const bytes = await readFile(source);
    response.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream' });
    response.end(request.method === 'HEAD' ? undefined : bytes);
  } catch {
    response.writeHead(404, { 'Content-Type': types['.html'] });
    response.end(await readFile(resolve(root, '404.html')).catch(() => 'Page not found'));
  }
}).listen(Number(process.env.PORT ?? (local ? 3247 : 3147)), '127.0.0.1');
