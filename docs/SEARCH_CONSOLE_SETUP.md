# Search ownership and submission

## Google Search Console

1. Sign in to [Google Search Console](https://search.google.com/search-console/), choose Add property, select Domain, and enter tnmagesh.dev without a protocol.
2. Copy Google's exact TXT record, including its prefix. At the authoritative DNS provider add it to the root host, commonly @. Keep existing records and retain the verification record after setup.
3. After the record is visible in public DNS, select Verify. A Domain property covers the bare and www hosts. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
4. If DNS verification is unavailable, use a URL-prefix property for the host serving the actual portfolio. Choose HTML tag, set PORTFOLIO_GOOGLE_VERIFICATION to the tag's content only, rebuild production and select Verify.
5. After the approved deployment, submit the final canonical host's sitemap in Sitemaps. Inspect the homepage and selected case studies in URL Inspection. Use Test live URL and Request indexing where appropriate. Repeated requests do not guarantee coverage. [URL Inspection](https://support.google.com/webmasters/answer/12482179)
6. Review Performance for clicks, impressions, CTR, position and branded queries. Review Pages, sitemap status and Core Web Vitals for coverage and real-user performance when available.

## Bing Webmaster Tools

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/) and import the verified Google property, or add the canonical HTTPS site manually.
2. Use the ownership method Bing supplies. For its meta-tag method, set PORTFOLIO_BING_VERIFICATION to the msvalidate.01 tag content only and rebuild production. [Bing ownership verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
3. Submit the same canonical sitemap under Sitemaps and inspect important pages using URL Inspection. Review Site Explorer and the IndexNow report if adopting that protocol later. [Bing sitemap help](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed)

Account sign-in, DNS changes, ownership verification and submission require the owner's action or separate explicit authorization. None were performed in this preview. Submit https://tnmagesh.dev/sitemap.xml only once that host is canonical. With today's redirect still in place, the live endpoint is https://www.tnmagesh.dev/sitemap.xml.
