# Portfolio motion upgrade

## Interaction design

- The first eligible homepage visit plays a 680 ms TN. and line reveal. Hero text enters through staggered masks, followed by the supporting copy and actions. On precise-pointer desktops, a faint dot grid follows the pointer.
- Section headings, statistic counters, timeline rules, project visuals, architecture steps and contact typography reveal as they enter view. The final metric values are present in the rendered HTML and exposed to assistive technology.
- Project cards lift slightly on hover. Images use a mask and gentle scale. The locally available SMC screenshot also has a small scroll-linked offset. The public SMC case study offers direct links to causal architecture, replay and verified results.
- Links retain their original hit area while the text inside selected buttons responds to a mouse. The navigation includes an animated underline, compact scrolled wordmark, staggered mobile links and a reading-progress line.
- The technology strip runs only while in view and can be paused with a keyboard-accessible checkbox. Contact includes copy confirmation and back-to-top navigation. The local resume announces when the browser is asked to download it.
- Routes use a short entry transition with native history and scroll handling. Reduced-motion preferences suppress the opening, spatial reveals, pointer effects and marquee movement.

The upgrade uses CSS, intersection observation and frame-coalesced event handlers. It adds no new runtime dependency. Native scrolling, light route entries and flow-based case studies keep anchors and browser history predictable. Pinned sequences, shared-image route morphing and galleries were omitted. The cases have at most one screenshot each, and the SMC screenshot remains available through the localhost preview.

## Validation

TypeScript, ESLint, both existing unit tests and both static builds passed. All 15 Playwright tests passed against the public export and against the localhost resume preview. Checks covered six viewport widths from 360 to 1920 px, axe accessibility checks, reduced motion, JavaScript-disabled navigation, route history, scroll reveals, progress, the mobile menu, resume download and contact interactions.

### Lighthouse

Local Chrome audits used the same static server and unconfigured SEO mode before and after. The local build blocks indexing by design, which accounts for the SEO score of 66 in both runs. These measurements do not establish frame rate on other devices.

| Device | Performance | Accessibility | Best practices | LCP | Blocking time | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Mobile | 100 → 100 | 100 → 100 | 100 → 100 | 1,052 → 1,053 ms | 13 → 18 ms | 0 → 0 |
| Desktop | 100 → 100 | 100 → 100 | 100 → 100 | 1,052 → 1,052 ms | 10 → 18 ms | 0 → 0 |

The desktop and mobile stills show the resting state. The browser recording shows the opening, work jump, project hover and case-study navigation. Vercel reported no connected Git repository for the production project, so a branch push does not generate a Vercel preview.
