import { readdir } from 'node:fs/promises';

if (process.env.PORTFOLIO_LOCAL_PREVIEW === 'true') {
  throw new Error('Use npm run preview:local for the localhost-only assets.');
}

const files = await readdir('public', { recursive: true });
const privateFiles = files.filter((file) => /(?:\.pdf$|(?:^|[\\/])smc\.webp$)/i.test(file));
if (privateFiles.length > 0) {
  throw new Error('Remove private resume or research assets from public before exporting.');
}
