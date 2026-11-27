import { readdir } from 'node:fs/promises';

const files = await readdir('public', { recursive: true });
const privateFiles = files.filter((file) => /(?:\.pdf$|(?:^|[\\/])smc\.webp$)/i.test(file));
if (privateFiles.length > 0) {
  throw new Error('Remove private resume or research assets from public before exporting.');
}
