# Manas Rajowar — Portfolio

Personal portfolio website with a 3D animated hero, built with:

- **React 19 + TypeScript + Vite**
- **Three.js** via `@react-three/fiber` and `@react-three/drei` (3D hero scene)
- **Framer Motion** (scroll reveals, tilt cards, typewriter, counters)
- **Tailwind CSS v4**

## Development

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Editing content

All site content (bio, experience, projects, skills, links) lives in
[`src/data/resume.ts`](src/data/resume.ts) — edit that file to update the site
without touching any component. The downloadable resume is
[`public/resume.pdf`](public/resume.pdf).

## Deployment

The site is fully static — build and deploy `dist/` to Vercel, Netlify, or
GitHub Pages.
