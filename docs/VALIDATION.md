# Portfolio validation

Local validation ran on 27 November 2026 using Windows, Node.js 24.18.0, Next.js 16.4.6 and installed Chrome.

| Check | Observed result |
| --- | --- |
| TypeScript and ESLint | Passed |
| Node unit tests | 2 passed |
| Static production build | Passed |
| Playwright deployment configuration with a reserved test origin | 11 passed |
| Playwright localhost preview with the reviewed assets | 11 passed |
| Viewports | All 11 public routes checked at 360, 390, 768, 1024, 1440 and 1920 px |
| Accessibility | No axe WCAG A/AA violations in the tested routes |
| Links, images, console and navigation | Passed at the tested route entry points |
| Resume integration | Local PDF response, browser download and PDF-open link verified. The browser PDF viewer provides printing. |
| Privacy | Original phone number removed from the review copy, verified by PDF text extraction and visual inspection. No private workbook, broker credentials, source archive or market data copied. |

## Lighthouse

Homepage measured in Chrome using Lighthouse 13.6, against the export with a reserved HTTPS origin configured. The scores describe local audits. The default unconfigured export blocks indexing.

| Device | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 99 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Project evidence

The figures describe the accepted project validation records in the master progress log and the individual repositories. They are separate from portfolio website tests.

| Repository | Evidence reviewed | Snapshot referenced by case study |
| --- | --- | --- |
| SMC Intelligent Signal Engine | README, architecture, validation, benchmark, experiment log and readiness freeze | afd99e5 |
| Spotlight Windows | README, architecture and Release / UI validation | ba8f832 |
| Opening Range Scanner | README, architecture and offline validation | 7269c30 |
| Daily Quotes AI | README, architecture and Windows / Android / emulator validation | 23baa86 |
| NVIDIA research companion | README, architecture, validation and experiment log | 92d07fc |

The SMC screenshot was captured from the generated research-ready workbench with fictional data. The Spotlight screenshot shows the published Windows binary in hotkey-conflict fallback. The Daily Quotes image was rendered from the original Flutter offline widget in a mobile-size test viewport, using the app theme, the Material Icons font from the existing APK and a local text font. No Android device or emulator was available in this session. The scanner and NVIDIA companion use labeled architecture diagrams.

The SMC allocation result covers Python-traced engine allocation on 100 simulated instruments. Performance, predictive accuracy and profitability on genuine markets remain unverified. The website links appear only when configured, and the production export contains neither the local resume PDF nor the local SMC capture.
