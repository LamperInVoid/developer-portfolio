# LeetCode dashboard

The homepage and /leetcode/ build from the same validated server-side snapshot. The portfolio stays a static export, and visitors make no requests to LeetCode to render the dashboard. No LeetCode credentials are used.

LeetCode's [Terms of Service](https://leetcode.com/terms/) prohibit scraping and restrict unattended processes. A documented, permitted public statistics API was not found. The manual adapter is active and there is no scheduled refresh. A future approved provider would need a server runtime or a separate permitted snapshot pipeline. Next.js static export does not support incremental revalidation.

## Add a verified snapshot

Populate LEETCODE_USERNAME with the public handle and LEETCODE_SNAPSHOT_JSON with owner-verified public metrics, then build. Both variables are build inputs. Only allowlisted, validated data is rendered publicly. Leave unverified fields out. Do not put private submissions, credentials or problem solution code in the snapshot.

The snapshot needs username, capturedOn (YYYY-MM-DD in UTC) and solved (unique problem count). Optional fields include difficulty keyed by easy, medium and hard with solved and available counts, activity keyed by UTC date with submission totals, topics keyed by name with counts, ranking, activeDays, longestStreak, recent accepted submissions with title, slug, date, language and difficulty, badges with name and date, and contest with rating, ranking and attended. Omitted days remain unknown. The completion ring requires all three reliable difficulty denominators, and milestones use the unique solved count. A snapshot for a different handle does not render.

The displayed timestamp is the manual capture date. Historical progression and contest rating history require verified records over time. The current adapter does not infer previously solved totals from submissions.
## Validation

The configured public handle is invoid4214. An unauthenticated request to the public profile returned HTTP 403. The public link remains available in the portfolio and Person structured data. Stats await an owner-verified snapshot.

The initial local Lighthouse before/after comparison scored 100 for performance and accessibility on both mobile and desktop. SEO scored 66 in those unconfigured, noindex builds. These are local lab results. Field Core Web Vitals were unavailable for this feature branch.

ESLint, TypeScript, four unit tests, the production static build and 24 browser tests passed. Seven browser checks with fictional data exercised the fixture dashboard, including keyboard tooltips, dark-theme axe checks, reduced motion and six viewport widths. The fictional data is passed into the test build only.
