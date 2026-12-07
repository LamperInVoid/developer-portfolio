import type { projectSeo } from './seo';
import { localSmcImage } from './local-assets';
import { approvedUrl } from './profile';

export interface Project {
  slug: keyof typeof projectSeo;
  title: string;
  category: string;
  summary: string;
  status: string;
  stack: string[];
  achievement: string;
  commit: string;
  license?: string;
  milestone?: string;
  url?: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  flow: string[];
  problem: string;
  objectives: string;
  architecture: string;
  implementation: string;
  decisions: string;
  challenges: string;
  testing: string;
  results: string[];
  limitations: string;
  future: string;
}

export const projects: Project[] = [
  {
    slug: 'smc-signal-engine', title: 'SMC Intelligent Signal Engine', category: 'Quantitative research / Software engineering',
    summary: 'A provider-independent research platform for causal signal detection, historical replay, simulated execution and reproducible evaluation.',
    status: 'Private research project', stack: ['Python', 'SQLite', 'Parquet', 'Canvas'], achievement: '63 tests passed · byte-identical baseline replay',
    commit: 'afd99e5', milestone: 'smc-research-ready-v1',
    image: localSmcImage,
    flow: ['CSV / Parquet or mock ticks', 'Session-aware completed candles', 'Confirmed ledger + shadow events', 'Paper replay / walk-forward evaluation'],
    problem: 'A research replay can silently change past signals if it reads incomplete bars or future observations. Source-specific ingestion also makes it difficult to reproduce results with another dataset.',
    objectives: 'Keep confirmed signals causal and immutable, plug in replaceable data sources and preserve an auditable offline baseline.',
    architecture: 'Provider contracts normalize inputs. Session rules and the tick bucketer feed completed candles into the confirmed engine. Context and warnings run alongside the ledger. SQLite stores experiment metadata and Parquet stores licensed or synthetic history.',
    implementation: 'The research workbench exposes candle and tick replay. Structure features include BOS and CHoCH, internal and swing pivots, order blocks, fair value gaps, liquidity pools and higher-timeframe context. The warning lifecycle is recorded separately. Paper execution models next-open entry, gaps and ambiguous stop/target bars.',
    decisions: 'Input partitions carry provenance and permission metadata. Walk-forward folds purge overlapping labels and keep final evaluation separate. A fixed history window retains enough bars for the configured pivots and minimum lookback.',
    challenges: 'Bounded history had to preserve signal payloads exactly. The implementation compares against the frozen baseline across pivot widths and checks that historical and mock-stream inputs agree when their finalized candles and warm-up match.',
    testing: '63 regression tests passed. Chrome exercised workbench controls and cursor-scoped export. The suite checks prefix invariance, session boundaries, historical/mock-stream parity and one-time fictional final-holdout access.',
    results: ['The frozen baseline replay report was reproduced byte for byte.', 'At 100 simulated instruments, peak traced engine allocation fell from 342,416 to 42,416 bytes (87.6%). The measurement excludes whole-process and native browser memory.', 'Offline p95: 7.2 µs confirmed candle processing, 24.8 µs tick normalization and bucketing, and 3.5 ms visible dashboard update in the documented benchmark.'],
    limitations: 'All results use fictional inputs. Genuine predictive accuracy, profitability and broker latency remain unmeasured. Historical and live feeds are disabled pending documented permissions. Execution is simulated.',
    future: 'Obtain data-use and retention permissions, validate exact dataset partitions and calendar coverage, then evaluate the frozen protocol independently.',
  },
  {
    slug: 'spotlight-windows', title: 'Spotlight Windows / PulseFind', category: 'Desktop application',
    summary: 'A lightweight, keyboard-first Windows launcher that searches and opens Start Menu shortcuts.',
    status: 'Local Windows release build', stack: ['C#', 'WPF', '.NET', 'XAML'], achievement: '4 Release tests · zero build warnings or errors',
    commit: 'ba8f832', license: 'MIT', url: approvedUrl(process.env.PORTFOLIO_SPOTLIGHT_REPO, 'github.com') ?? 'https://github.com/LamperInVoid/spotlight-windows',
    image: { src: '/images/projects/spotlight.webp', alt: 'Published Spotlight window showing two results for 7-Zip', caption: 'Published Windows application · search in hotkey-conflict fallback', width: 800, height: 575 },
    flow: ['Start Menu shortcuts', 'Background catalog', 'Deterministic ranking', 'WPF results + shell launch'],
    problem: 'Opening a known application should be possible with a few keystrokes, without browsing folders or leaving the keyboard.',
    objectives: 'Catalog installed shortcuts, rank matches predictably and support a complete keyboard flow.',
    architecture: 'Catalog reads user and common Start Menu shortcuts in the background. SearchViewModel manages query, results and status. Spotlight.Core provides platform-independent ranking. WPF owns native hotkey registration and shell launch.',
    implementation: 'Ctrl+Space toggles the launcher. Arrow keys select results, Enter opens a selected shortcut, Escape hides the window and keyboard Exit closes it. A taskbar-accessible fallback handles hotkey conflicts.',
    decisions: 'Rank ties resolve by name and path. Launching requires selecting a discovered shortcut. Catalog traversal skips inaccessible directories and reparse points.',
    challenges: 'A shortcut conflict could leave keyboard users without a reliable route to open or exit the window. The fallback stays accessible and a focused Exit button keeps its Enter action.',
    testing: 'Four Release tests cover ranking. Desktop validation exercised search focus, both arrow directions, explicit launch and keyboard Exit in the conflict fallback.',
    results: ['Release built with zero warnings and errors.', 'Framework-dependent win-x64 publish completed locally.'],
    limitations: 'Ordinary global hotkey delivery, previous-window focus restoration, mixed DPI and deleted shortcuts remain foreground validation items. Indexing covers Start Menu shortcuts.',
    future: 'Run the remaining checklist on a foreground desktop at different display scales.',
  },
  {
    slug: 'opening-range-scanner', title: 'Opening Range Scanner', category: 'Financial software / Python',
    summary: 'An intraday scanner that identifies opening-range breakouts and reversals from a configurable Excel watchlist.',
    status: 'Offline acceptance', stack: ['Python', 'Excel', 'FYERS adapter'], achievement: '11 tests passed · offline reversals verified',
    commit: '7269c30', license: 'MIT', url: approvedUrl(process.env.PORTFOLIO_SCANNER_REPO, 'github.com') ?? 'https://github.com/LamperInVoid/opening-range-scanner',
    flow: ['Read-only Excel watchlist', 'Range and quote provider', 'Per-symbol state', 'CLI signals and risk levels'],
    problem: 'Scanning a watchlist for a threshold crossing requires consistent handling of session time, duplicate signals and reversals.',
    objectives: 'Define the first 15-minute opening range, apply strict buffered thresholds and support a deterministic offline run.',
    architecture: 'The Excel reader validates and deduplicates symbols. Provider adapters supply opening bars and quotes. A per-symbol state machine emits events that the CLI formats.',
    implementation: 'The scanner uses the 09:15 IST opening candle. A strict cross beyond the buffer can produce a signal with a stop at the opposite range boundary and a default 2R target. Reentry clears active state and an opposite cross can emit a reversal.',
    decisions: 'The strategy is independent of broker calls. The workbook is read-only. Public simulation uses a separate fictional fixture.',
    challenges: 'Time-zone handling on Windows required IANA timezone data. Mocked candle selection and explicit threshold tests cover the session boundary and equality case.',
    testing: '11 automated tests passed, including normalization, missing opening data, exact risk levels, duplicates and reversals. The fictional CLI simulation exited successfully.',
    results: ['Offline breakout and reversal behavior verified.', 'Private workbook exclusion verified and both original workbook hashes preserved.'],
    limitations: 'Live broker mapping, quote freshness, quotas and session calendar checks remain deferred. The scanner reports theoretical levels and does not track fills.',
    future: 'Verify live-read behavior with documented permissions and an approved read-only session.',
  },
  {
    slug: 'daily-quotes-ai', title: 'Daily Quotes AI', category: 'Mobile application / Full stack',
    summary: 'A Flutter quotes app with offline preview, account-bound favorites and optional server-side AI quote generation.',
    status: 'Android debug + emulator validated', stack: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'OpenRouter'], achievement: '9 tests passed · Firebase emulator checks passed',
    commit: '23baa86', license: 'MIT', url: approvedUrl(process.env.PORTFOLIO_QUOTES_REPO, 'github.com') ?? 'https://github.com/LamperInVoid/daily-quotes-ai',
    image: { src: '/images/projects/quotes.webp', alt: 'The Daily Quotes offline screen showing a local quote and favorites controls', caption: 'Actual Flutter offline UI · widget-test render at mobile size', width: 390, height: 780 },
    flow: ['Flutter client / offline preview', 'Firebase Auth + callable', 'Firestore cache, quota and favorites', 'Server-side quote provider'],
    problem: 'A quote app needs a useful first run without cloud credentials while protecting saved data and limiting paid provider requests when online.',
    objectives: 'Support a local preview, owner-scoped favorites and authenticated generation with cache reuse and predictable failure handling.',
    architecture: 'Flutter uses Firebase Auth and accesses owner-scoped favorites. The callable manages Firestore cache and quota transactions, then invokes OpenRouter on the server.',
    implementation: 'Offline mode serves bundled quotes. Online generation shares cached category quotes by UTC day, with a generation lock and account quota. The server validates provider output type and length.',
    decisions: 'Provider credentials stay server-side. Clients cannot access cache and quota collections directly. A demo-only emulator flag selects a loopback provider for integration tests.',
    challenges: 'Concurrent first requests could duplicate external calls. A cache transaction and expiring generation lock coordinate requests and recover from failed generation.',
    testing: 'Five Node.js 22 tests and four Flutter tests passed. Emulator integration verified authentication, owner-only access, cache isolation, quota, concurrent generation, failures and timeouts.',
    results: ['Flutter analysis finished with no issues.', 'Android debug APK built successfully. Firebase Auth, Firestore and Functions emulator checks passed.'],
    limitations: 'App Check, content moderation and aggregate spending controls remain open before production. Offline favorites last for the session. Store publication is outside this milestone.',
    future: 'Complete production safeguards, then validate release builds and production configuration separately.',
  },
  {
    slug: 'nvidia-quantitative-agent', title: 'NVIDIA Quantitative Signal Discovery Research Companion', category: 'Quantitative research / Data engineering',
    summary: 'An independent quantitative research framework for reproducible signal benchmarking, synthetic financial data analysis and chronological out-of-sample evaluation.',
    status: 'Offline CPU acceptance', stack: ['Python', 'NumPy', 'pandas'], achievement: '8 tests passed · two byte-identical benchmark reports',
    commit: '92d07fc', license: 'Apache-2.0 (upstream attribution preserved)', url: approvedUrl(process.env.PORTFOLIO_RESEARCH_REPO, 'github.com') ?? 'https://github.com/LamperInVoid/nvidia-quantitative-agent',
    flow: ['Seeded synthetic close panel', 'Trailing features + forward labels', 'Purged train / holdout split', 'Rank-correlation report'],
    problem: 'A signal experiment can look convincing if training labels overlap the holdout or if candidate selection sees holdout scores.',
    objectives: 'Build a reproducible CPU baseline that keeps candidate selection and chronological evaluation separate.',
    architecture: 'A seeded price panel feeds trailing momentum, reversal and volatility features. Forward returns form labels. The harness ranks each feature against future returns per date and writes a JSON report.',
    implementation: 'Candidate selection uses mean training cross-sectional Spearman IC. The final chronological slice evaluates the selected candidate separately.',
    decisions: 'Purge the last forward-horizon positions before the split. Holdout features may use prices that were observable earlier. Dates with too few valid pairs or constant ranks are skipped.',
    challenges: 'Feature and label alignment can silently drift. Axis checks and tests for constant ranks and trailing features guard against data leakage and invalid comparisons.',
    testing: 'Eight tests passed across seed determinism, ranks, feature causality, input dimensions and holdout length.',
    results: ['Two CPU benchmark runs produced byte-identical reports.', 'The selected candidate was scored on 85 separate synthetic holdout periods.'],
    limitations: 'The synthetic benchmark establishes no trading edge or profitability. NVIDIA’s upstream workflow remains unexecuted. This is an independent implementation with no NVIDIA affiliation or endorsement.',
    future: 'Keep any upstream evaluation separate, pinned to a reviewed revision and run only in an approved isolated environment.',
  },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
