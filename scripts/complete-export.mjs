import { copyFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

async function visit(path) {
  for (const dirent of await readdir(path, { withFileTypes: true })) {
    if (!dirent.isDirectory() || dirent.name === '_next') continue;
    const child = join(path, dirent.name);
    if (dirent.name.startsWith('__next.')) {
      await exposeSegments(child, path, dirent.name);
    } else {
      await visit(child);
    }
  }
}

// Next's router requests dotted segment URLs. Export those aliases so file-only
// hosts can serve client navigation straight from the generated directory.
async function exposeSegments(directory, route, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const original = join(directory, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      await exposeSegments(original, route, name);
    } else if (entry.isFile() && entry.name.endsWith('.txt')) {
      await copyFile(original, join(route, name));
    }
  }
}

await visit(process.argv[2] ?? 'out');
