import { existsSync } from 'node:fs';
import { join } from 'node:path';

function hasPreviewFile(name: string) {
  return process.env.PORTFOLIO_LOCAL_PREVIEW === 'true' && existsSync(join(process.cwd(), '.private', name));
}

export const hasLocalResume = hasPreviewFile('resume-public-copy.pdf');
export const localSmcImage = hasPreviewFile('smc-public-copy.webp')
  ? { src: '/images/projects/smc.webp', alt: 'The SMC workbench with fictional candles, replay controls and a signal ledger', caption: 'Original offline workbench · fictional market data', width: 1440, height: 920 }
  : undefined;
