# Dark mode preview

The original light palette remains the default. Semantic CSS and Tailwind tokens cover the page, elevated panels, text, borders, interactive states, buttons, contact, and the media player. Existing project media and the resume PDF keep their original appearance.

The header switch stores the choice in local storage. A small parser-time script restores it and sets browser theme color before React hydrates. The switch uses the native View Transition API to reveal the new palette in a 540 ms circle centered on the control. Browsers without document-level View Transitions and users who prefer reduced motion switch immediately. With local storage blocked, the current page can still switch. A new visit then defaults to light.

## Verification

TypeScript, ESLint, two unit tests and the static production build passed. The 22 Playwright checks cover both themes, all six requested viewport widths, axe checks on public routes and 404, keyboard/focus behavior, reduced motion, fallback, refresh and browser history, and playback continuity. Chromium recorded the animated reveal in both directions.

Local Lighthouse scores on the default light homepage were 99 performance on mobile and 98 on desktop. Accessibility and best practices were 100 on both. The local export blocks search indexing, so local SEO scored 66. These are local browser measurements.

The branch is for preview review. Production, the custom domain, DNS and certificates are outside this release.
