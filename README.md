# T N Magesh — Engineering Portfolio

A monochrome portfolio with five software case studies, engineering evidence, professional experience and contact information. Next.js App Router, TypeScript, Tailwind CSS and Motion build the site as static HTML.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev`. The dev server prints its local address. Run `npm run build` followed by `npm start` to inspect the deployment export at `http://127.0.0.1:3147/`.

The local checkout includes reviewed preview copies of the actual redacted resume and fictional SMC workbench capture. Run `npm run preview:local` and open `http://127.0.0.1:3247/` to see them. The button on the Resume page opens the PDF viewer for printing. Preview assets live in the ignored `.private` directory and are served only by this loopback preview. The preview exports HTML to `out-local`.

## Configuration

Copy `.env.example` to `.env.local` for local configuration. Set profile and project URLs only after confirming that they are approved and publicly reachable. Leave availability disabled until confirmed. Edit profile, statistics, experience, skills and project writeups in `src/data`.

## Validation

Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e`. Playwright uses installed Chrome by default. To use Playwright-managed Chromium, install it and set `PLAYWRIGHT_CHANNEL=chromium`. Set `PLAYWRIGHT_LOCAL_PREVIEW=true` after building the local preview to test the reviewed local assets. Run `npm run audit:lighthouse` while the export server is running.

The validation report lists project evidence, audit scores and remaining capture limits. [Validation report](docs/VALIDATION.md)

## Deployment

The deployable export is `out`. On Vercel or another static host, use `npm ci`, `npm run build` and output directory `out`. Configure the host to serve directory indexes and return `404.html` for missing paths. Use the exact approved HTTPS origin in `PORTFOLIO_URL` at build time to enable canonical tags, social image URLs and indexing. Build again after configuration changes.

The publication build excludes the local preview assets. It shows an SMC architecture diagram and a resume-by-email fallback. The local preview demonstrates the configured public resume path `public/resume/TN_Magesh_ATS_Resume.pdf`. To include a PDF or the workbench capture in a future public build, first approve the exact files for public distribution, then update the public asset check and supplied assets together. Do not publish `out-local` or the contents of `.private`.

## License

Application source uses MIT. Dependencies and fonts retain their upstream terms. Inter and Geist use the SIL Open Font License.
