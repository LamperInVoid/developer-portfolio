# SEO implementation

The 11 public routes use descriptive titles and unique descriptions from the metadata inventory in src/data/seo.ts. Homepage and general pages use a shared 1200 × 630 Geist card. Each of the five case studies uses its own card composed from the real demonstration poster. Open Graph supplies title, description, site name, canonical URL and image. Twitter/X gets a large-image card. TN. branding uses SVG, a 48 px ICO and a 180 px Apple touch icon. Platform-specific link preview caches were not inspected.

The homepage graph describes a WebSite and ProfilePage with a Person main entity. Case studies identify the creator and provide either SoftwareApplication or SoftwareSourceCode, with breadcrumb paths. Application markup intentionally omits ratings, prices and other unsupported properties. Chapter labels and explanatory text provide the silent videos' equivalent information. VideoObject is deferred because a dedicated watch-page or rich-result eligibility was not established.

## Canonical host and robots

The desired endpoints are https://tnmagesh.dev/sitemap.xml and https://tnmagesh.dev/robots.txt. Set PORTFOLIO_URL to the desired HTTPS origin at production build time. Build-time tests use the requested bare host. Vercel preview builds get noindex, nofollow and an empty sitemap even when the canonical origin is supplied. Unconfigured builds also block indexing. Production emits canonical page and social URLs and a sitemap containing exactly the 11 indexable pages. Dates are omitted because accurate route-level change dates are unavailable.

The live apex currently redirects to www. Before publishing with apex canonicals, approve reversing that redirect so apex serves 200 and www redirects permanently to it. Consider redirecting the older Vercel alias as part of that approved change. If retaining the current redirect, build using https://www.tnmagesh.dev instead. Align redirects, canonical tags, sitemap and Search Console submissions. Keep the production indexability setting separate from preview.

## Validation

Browser checks parse rendered JSON-LD and verify graph types, creator identity, breadcrumb positions, private link exclusion, canonical and absolute Open Graph URLs, static image responses, sitemap coverage and crawler behavior. Schema.org validity and Google rich-result eligibility are separate checks. Run the [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results) using a public production URL or pasted HTML. External rich-result eligibility remains unverified.

The portfolio, dark mode, demos, responsive layout and contact workflow remain in place. The resume PDF remains outside the public build. No tracking, paid service, domain, DNS or certificate changes are part of this branch.

### Measured results

| Check | Previous live homepage | New local indexable export |
| --- | --- | --- |
| Mobile performance / SEO | 99 / 100 | 100 / 100 |
| Desktop performance / SEO | 96 / 100 | 99 / 100 |
| New export LCP / CLS | — | 1.20 s / 0 on mobile and desktop |

Accessibility and best practices scored 100 in both audits. The baseline used the live network and the comparison used loopback, so the performance difference does not isolate the effect of the change. No field INP was measured. The static build, lint, TypeScript, two unit tests and all 23 indexable-export Playwright tests passed. All six JSON-LD graphs were checked against the official Schema.org vocabulary in addition to the browser assertions.
