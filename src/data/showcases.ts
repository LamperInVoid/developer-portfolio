export interface Chapter {
  time: number;
  title: string;
  text: string;
}

export interface Showcase {
  poster: string;
  video?: string;
  animation?: string;
  caption: string;
  chapters: Chapter[];
}

function showcase(slug: string, caption: string, chapters: Chapter[]): Showcase {
  return { poster: `/projects/${slug}/poster.webp`, video: `/projects/${slug}/demo.mp4`, caption, chapters };
}

export const showcases: Record<string, Showcase> = {
  'spotlight-windows': showcase('spotlight-windows', 'Actual launcher captures · reconstructed Windows desktop context', [
    { time: 0, title: 'Open Spotlight', text: 'The published launcher runs locally. This recording uses the documented hotkey-conflict fallback.' },
    { time: 3, title: 'Find an application', text: 'Typing 7-Zip filters genuine Start Menu results, with keyboard-first selection.' },
    { time: 7, title: 'Launch from the results', text: 'The accepted desktop test verified a 7-Zip launch, keyboard navigation and Exit.' },
  ]),
  'smc-signal-engine': showcase('smc-signal-engine', 'Actual offline workbench · fictional market data', [
    { time: 0, title: 'Choose a fictional instrument', text: 'The workbench loads an offline fixture for replay.' },
    { time: 3, title: 'Advance the replay', text: 'The candle cursor exposes only the history available up to that step.' },
    { time: 7, title: 'Verify causal behavior', text: '63 regression tests passed. The offline 100-instrument benchmark measured an 87.6% reduction in peak traced engine allocation.' },
  ]),
  'daily-quotes-ai': showcase('daily-quotes-ai', 'Actual Flutter widget-test captures · offline · framed for presentation', [
    { time: 0, title: 'Open the quotes app', text: 'The offline screen shows locally available quotes and a category selector.' },
    { time: 3, title: 'Try offline fallback', text: 'Request a quote to see the application’s local fallback behavior.' },
    { time: 7, title: 'Save a favorite', text: 'The real offline favorites list updates. Four Flutter tests passed in the accepted validation.' },
  ]),
  'opening-range-scanner': showcase('opening-range-scanner', 'Actual Python CLI output · paced playback of an offline simulation', [
    { time: 0, title: 'Read the fictional watchlist', text: 'The scanner reads its example workbook to establish the simulated opening range.' },
    { time: 3, title: 'Detect a breakout', text: 'The CLI displays a simulated entry, stop-loss and target calculated at 2R.' },
    { time: 7, title: 'Watch a reversal', text: 'The accepted offline run covers reversal and repeat suppression. Eleven automated tests passed.' },
  ]),
  'nvidia-quantitative-agent': showcase('nvidia-quantitative-agent', 'Explanatory animation using verified synthetic CPU benchmark artifacts', [
    { time: 0, title: 'Generate the synthetic panel', text: 'This independent framework generates synthetic returns from a fixed seed.' },
    { time: 3, title: 'Separate training and holdout', text: 'Candidates are selected during training and scored separately on chronological holdout periods.' },
    { time: 7, title: 'Verify reproducibility', text: 'Two CPU runs produced byte-identical reports and eight automated tests passed.' },
  ]),
};
