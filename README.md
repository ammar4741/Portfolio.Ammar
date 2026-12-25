# Mohammad Ammar — Personal Portfolio

A personalized developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4, GSAP and Three.js.

## Personalization

- Brand: `Mohammad Ammar`
- Name: Mohammad Ammar
- Role: AI-Powered Full-Stack Developer
- Social profiles and contact details are centralized in `src/data/portfolio.ts`.
- Project entries, technologies, contribution summaries and optional repository/demo links are data-driven in the same file.
- All component styling is Tailwind CSS v4 utility classes in TSX (converted 2026-12-25, design unchanged). The only CSS file is `src/index.css`: Tailwind imports, design tokens, keyframes and base rules. Tailwind preflight is intentionally not imported because its global reset breaks the existing design.

## Development

Requirements: Node.js 20.19+ or 22.12+, and npm 10+.

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Tailwind is already in `devDependencies` (`tailwindcss` + `@tailwindcss/vite`); `npm ci` installs it, no extra setup. `vite.config.ts` registers the Tailwind plugin and `src/index.css` imports Tailwind theme + utilities (no preflight — do not replace those imports with `@import "tailwindcss"`, it breaks the design).

## Updating content

Edit `src/data/portfolio.ts` to update profile details, social links, technology groups or projects. Optional `github` and `liveDemo` properties are omitted from the interface when no verified URL is available. Replace `/images/placeholder.webp` with actual project screenshots before public launch.

## Contact and privacy

The email link opens the visitor's email client. WhatsApp displays the username `ammar4741` while its click-through URL uses the international phone-number format required by `wa.me`; the phone number is not printed as visible page text. The number remains discoverable in the link destination/page source. No contact form or server-side message endpoint is configured, so no server-side form validation or spam filtering is claimed.

## Original project attribution and license

This portfolio is based on the original work of Moncy Yohannan. The original `LICENSE` file is retained and must be reviewed alongside any permission granted by the original author. Original design and assets remain attributed to their creator. Do not remove the license or attribution notice.

## Release limitations

- Project preview cards currently use a placeholder image because verified project screenshots were not supplied.
- No resume/CV file was supplied, so a downloadable resume is not linked.
- The 3D avatar model file is unaltered; a dark navy T-shirt and charcoal pants are applied at runtime in `src/components/Character/utils/character.ts` so identity, proportions, rigging and animation are preserved. A runtime moustache was tried and removed at Mohammad's request on 2026-12-25; the face is the original.
- Production build, TypeScript and ESLint were verified after a clean `npm ci` on 2026-12-24 and re-verified on 2026-12-25 after the moustache removal and Career update (see `AUDIT-REPORT.md`).
