# Rohit Kumar · Data & AI Portfolio

A static React and TypeScript portfolio for data analytics and business intelligence. It includes four flagship case studies, supporting analytics and applied AI work, a shareable project explorer and an evidence-backed investigation replay. The homepage adapts [Shah’s Personal Portfolio Template](https://www.figma.com/community/file/1116316830579955404/personal-portfolio-template) with Rohit’s portrait, verified credentials, case studies, and direct contact links.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

`npm run build` builds the client, renders each route to a physical HTML file, and checks route metadata, local links and media. `dist/` is the deployable directory. See the [design and test report](design-qa.md) for local browser and Lighthouse checks. The analyst demo is an original MP4 and loads only when a visitor opens it. The investigation replay uses precomputed Classicmodels evidence.

## Update the portfolio

- Edit `src/projects.ts` for project copy, metadata, technology tags and source links. Chart datasets and the replay live in `src/evidence.tsx`.
- Update `src/profile.ts` for profile links, education, experience and capabilities. The web resume at `/resume/` is printable and links to the one-page PDF at `public/Rohit-Kumar-Resume.pdf`. Update the PDF when the public resume changes.
- Put project assets in `public/projects/` and provide descriptive alt text. A new case study needs a 1200 × 630 PNG matching its slug in `public/social/`.
- Update the [content verification report](CONTENT-VERIFICATION.md) when changing material claims or metrics.
- Share a focused view with `/work/?category=ai`, `?category=ml`, `?category=analytics`, or `?category=engineering`.

## Publish to GitHub Pages

1. In [repository settings](https://github.com/rohitkr8527/rohitkr8527.github.io/settings/pages), select **GitHub Actions** as the source under **Build and deployment**.
2. Push the files to `main`. The **Portfolio CI and Pages** workflow type-checks, lints, builds and publishes the resulting artifact. Pull requests run the same checks.
3. Open [the public site](https://rohitkr8527.github.io/) and confirm a case-study URL loads directly and after refresh. The sitemap is at `/sitemap.xml`.

The Vite base is `/` for the user-site repository. Directory-index HTML preserves direct links and search indexing without a client-side fallback redirect.

