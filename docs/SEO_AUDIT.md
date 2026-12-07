# Initial SEO audit

Audited the live release on 7 December 2026, before the SEO upgrade.

| Area | Observed |
| --- | --- |
| Google and Bing indexing | Public search did not provide reliable confirmation. Search Console and Bing URL Inspection access were unavailable. Indexing status remains unverified. |
| Host routing | The apex returned a 308 to www. The original Vercel alias returned 200. The prior protected preview redirected to sign-in. |
| Route handling | All 11 public www pages returned 200. The slashless Projects path redirected to the trailing-slash version. A tracking query rendered the clean canonical. A missing path returned 404. |
| Crawling | Live robots allowed crawling and named the www sitemap. Canonical tags used www consistently. |
| Metadata | All pages had titles and descriptions. Some titles were generic. Social metadata reused one image and omitted the site name. |
| Structured data | Homepage emitted Person. Case studies emitted SoftwareSourceCode. A site graph and breadcrumbs were absent. |
| HTML and mobile | The 11 pages rendered meaningful content in Chromium with JavaScript disabled at 390 px, each with one H1 and no horizontal overflow. No rendered image lacked an alt attribute. |
| Verification | No Google or Bing verification meta tag was visible. Account verification could not be established from HTML. |
| Links | The GitHub account and all four public project repositories returned 200. Their five public READMEs lacked a portfolio link. The private SMC link was absent. |
| Media | Demonstrations already had posters, controls and textual walkthroughs. Existing recordings were suitable for use as source art in share images. |

Live Lighthouse homepage in Chrome scored 99 mobile / 96 desktop for performance and 100 on both for accessibility, best practices and SEO. These are lab results. Field INP, Core Web Vitals data, search impressions and platform share-card cache behavior were unavailable.

References: [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Bing index troubleshooting](https://www.bing.com/webmasters/help/why-is-my-site-not-in-the-index-2141dfab), [Next.js Metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).
