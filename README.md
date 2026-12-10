# Shiwam Vishwakarma — Portfolio

A one-page portfolio built with Next.js 16 (App Router), React 19 and TypeScript. The look is dark and editorial with an acid-lime accent. Its motion comes almost entirely from CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/portfolio.ts` | Every word on the site: profile, stats, jobs, projects, skills, education. Edit here first. |
| `src/app/globals.css` | Design tokens, keyframes and all component styles. Change `--accent` to re-theme the site. |
| `src/app/layout.tsx` | Fonts (Space Grotesk, JetBrains Mono, Instrument Serif via `next/font`), metadata, ambient layer |
| `src/app/page.tsx` | Section order |
| `src/components/` | One file per section, plus a few small client components |

## Motion

- **Cursor**: a trailing ring and dot follow the pointer, and the ring grows over links and buttons. An accent dot grid lights up around the cursor (`AmbientLayer.tsx`). This is off on touch screens.
- **Background**: a slowly drifting dot grid.
- **Scroll**: sections rise in using CSS scroll-driven animations (`animation-timeline: view()`), and a progress bar runs along the top. Browsers without support, such as Firefox, get the same reveal from an IntersectionObserver (`RevealFallback.tsx`).
- **Details**: the name slides up on load, a badge spins, the tech marquee pauses on hover, the log feed scrolls, cards lift on hover, and the IST clock ticks live.
- All of it switches off when the visitor's system asks for reduced motion.

Four small components run in the browser: `AmbientLayer`, `RevealFallback`, `LiveClock` and `ExperienceTabs`, which has accessible tabs that work with the arrow keys. The rest render on the server, and the page is statically prerendered.
