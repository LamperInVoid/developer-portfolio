# T N Magesh — Engineering Portfolio

Personal portfolio with software engineering case studies, project evidence, professional experience and contact information. The application uses Next.js static export, TypeScript, React and Tailwind CSS. Centralized content lives under src/data. Layout, routing and metadata live under src/app.

## Local development

Use Node.js 24. Run npm ci, then npm run dev. Run npm run lint, npm run typecheck and npm test before building. Run npm run build followed by npm run test:e2e to check the exported site in Chrome. A branch without its local Chrome installation can use Playwright Chromium with PLAYWRIGHT_CHANNEL=chromium.

## Publication and deployment

The site exports to out. For a future approved Vercel deployment, use the Next.js framework preset and the repository's npm run build command. Set PORTFOLIO_URL only to the verified deployed site. Project and profile links belong in the centralized site configuration after their destinations are verified. The SMC case study has no external repository link. The resume PDF is unavailable until an approved, privacy-reviewed copy is provided.

## License

Application source uses MIT. Third-party dependencies and fonts retain their upstream terms. Inter and Geist use the SIL Open Font License. See package metadata and bundled license notices for dependency-specific terms.

## Local validation

The 27 November 2026 publication check passed lint, TypeScript checks, two Node tests, the static export, and ten Playwright Chrome tests. The build checks the public directory for private resume and research assets. The export was independently checked for those files.
