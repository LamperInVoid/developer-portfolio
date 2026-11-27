import { mkdir, writeFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';

const url = process.argv[2] ?? 'http://127.0.0.1:3147/';
await mkdir('test-results/lighthouse', { recursive: true });
const chrome = await launch({ chromeFlags: ['--headless=new', '--disable-extensions'] });
try {
  for (const device of ['mobile', 'desktop']) {
    const result = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error', preset: device === 'desktop' ? 'desktop' : undefined });
    if (!result) throw new Error('Lighthouse returned no report.');
    await writeFile(`test-results/lighthouse/${device}.json`, result.report);
    console.log(device, Object.fromEntries(Object.entries(result.lhr.categories).map(([name, value]) => [name, Math.round((value.score ?? 0) * 100)])));
  }
} finally {
  await chrome.kill();
}
