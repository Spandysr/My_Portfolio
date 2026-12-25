# Spandana S R — Portfolio

A recruiter-focused portfolio for AI/ML, GenAI, and cybersecurity roles, built with React, TypeScript, and Vite. Project and profile content is maintained in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run build
npm run lint
```

## Deploy to Vercel

1. Import `Spandysr/My_Portfolio` in Vercel and select the `main` branch.
2. Use the detected Vite settings, or set the build command to `npm run build` and output directory to `dist`.
3. Add `spandanasr.me` in **Project → Settings → Domains**, then configure the DNS records Vercel displays at your DNS provider.
4. Set `https://spandanasr.me` as the primary domain and enable HTTPS. The canonical link, sitemap, and robots file already use this domain.
5. Redeploy after DNS verification. No API keys or runtime environment variables are required.

The site is a static Vite build. Vercel serves `public/robots.txt`, `public/sitemap.xml`, and the downloadable resume from the generated `dist/` directory.

## Content and assets

- Update profile, projects, experience, education, skills, certifications, and contact information in `src/data/portfolio.ts`.
- The website resume is `public/Spandana_S_R_Resume_Website.pdf`.
- Project cards only render code links for repositories that were checked. No live demo URLs are currently listed.
- The hero currently uses a CSS purple halo instead of a 3D avatar. The supplied GLB is not used because its outfit and facial controls do not meet the portfolio brief.
- The cybersecurity project card has a one-shot shield-and-particle reveal when it enters the viewport; it honors reduced-motion preferences.
- The RAG project card has a one-shot document-node connection reveal with the same viewport and reduced-motion behavior.
- The Contact section has a one-shot paper-plane delivery reveal. Until an avatar is supplied, the plane lands at a glowing contact node rather than a character.
- `src/components/AvatarScene.tsx` and `public/animations/avatar-actions.json` are retained for reference, but are not mounted by the hero. A replacement model needs suitable modest clothing, clean face textures, a compatible humanoid rig, and facial controls before 3D animation is reintroduced.

The original MIT license and its copyright notice are preserved in [`LICENSE`](LICENSE).
