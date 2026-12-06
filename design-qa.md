# Design and verification

Final result: pass for the local production build.

## Figma template adaptation

The homepage follows [Shah’s Personal Portfolio Template](https://www.figma.com/design/mcQFMpR3dm4k94E3gkalSx/?node-id=216-14). The production capture was compared with Figma’s 1280 px hero render and the design context for the lower sections.

- **Layout and typography.** The 920 px content column, dark hero and navigation bar, circular right-hand portrait, centered section headings, alternating case-study rows, and dark experience and contact bands carry over. Inter is used for body copy, Raleway for headings, and IBM Plex Mono for small technical labels. The homepage uses one primary CTA color.
- **Portrait and assets.** Rohit’s upright photo is shifted slightly right inside its circular crop. The IIT Guwahati and Kaggle marks are 24 px. Media includes the original analyst recording and Power BI executive dashboard, source-data chart redraws, and Streamlit captures for PrivacyGuard and VideoRAG.
- **Content adaptations.** Verified credentials replace the sample logo strip, capabilities replace testimonials, and direct email and social links fill the contact section. Dark mode remains available for the content sections. Button and text colors were adjusted for contrast within the reference palette.
- **Mobile.** The portrait stays to the right of the name, the intro and actions flow beneath it, the case-study rows stack, and the mobile email target is at least 44 px high.

## Functional checks

- Strict TypeScript, ESLint and the production build passed. The build checked 12 prerendered routes, local links and media, canonical URLs, social previews, robots.txt, sitemap and the 404 artifact.
- All 12 routes loaded individually with no horizontal overflow at 320, 390 and 768 px. Chromium also confirmed the desktop layout, rightward portrait crop, 24 px credential marks, PDF download link, print-visible profile links, and Copy email. Interaction checks covered keyboard navigation, theme persistence, project filters, chart data tables, expanded media, and video playback controls and metadata.
- Axe reported zero automated violations on the mobile homepage, contact and resume pages, and the analyst, growth, PrivacyGuard and VideoRAG case studies. The audited routes were served locally from the production build.
- Public GitHub and Hugging Face links in the site resolved. LinkedIn returned an automated access restriction. Its URL is corroborated by the public GitHub profile and the author’s brief.

## Lighthouse 13.7.0 · Initial template adaptation

| Local production route | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Figma template adaptation, mobile homepage | 100 | 100 | 100 | 100 |
| B2B Growth Funnel case study, desktop preset | 100 | 100 | 100 | 100 |

These are lab scores from the initial local preview. The audit changes were verified with the production build and browser checks above.

