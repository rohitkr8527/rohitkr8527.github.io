# Portfolio development guidelines

- Keep the site static and deployable to GitHub Pages at the root of `rohitkr8527.github.io`. Generate real HTML for new public routes and verify direct access.
- Use strict TypeScript. Reuse the project registry, layout, media and chart components. Keep profile information in `src/profile.ts` and case studies in `src/projects.ts`.
- Verify public claims against original sources. Record material metrics, evaluation scope, limitations and asset provenance in `CONTENT-VERIFICATION.md`. Keep benchmark scores, dataset findings and realized business outcomes distinct.
- Feature only confirmed public, original work. Keep credentials, private project names, client details and private source code outside this repository.
- Use the editorial design tokens in `src/styles.css`. Maintain readable contrast, keyboard focus, meaningful labels, light and dark themes, and reduced-motion behavior.
- Use actual project screenshots and data. Label handwritten examples and recorded analyses. Keep a data table for every chart and a text equivalent for each diagram.
- Before shipping, run `npm run typecheck`, `npm run lint`, and `npm run build`. Check new routes, media and interactions on representative desktop and mobile sizes.

