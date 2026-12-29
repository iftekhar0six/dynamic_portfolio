# Iftekhar Ansari — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite and Lucide icons. The visual direction is an all-black, grain-textured editorial portfolio inspired by the restraint and visual rhythm of the supplied reference: condensed display type, fine dividers, a restrained acid-lime identity, deliberate negative space, and wide project presentations.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Content updates

- Hero, identity, portrait and social links: `src/components/Hero.tsx`
- Work and project descriptions: `src/components/Projects.tsx`
- Profile, language and technical skills: `src/components/About.tsx`
- Career timeline and education: `src/components/Experience.tsx`
- Contact details: `src/components/Footer.tsx`
- Theme tokens, layout, texture, animation and responsive breakpoints: `src/index.css`

The résumé PDF and supplied portrait assets are stored in `public/`. The site uses a fixed dark theme, responsive navigation, selected scroll-reveal transitions, restrained hover states, a desktop-only cursor-chase ring with an expanding interactive state, a subtle animated marquee, and reduced-motion support. The cursor follower is disabled on touch/coarse pointers and for users who prefer reduced motion; native text-entry cursors remain available. On wide desktop screens, the selected-project gallery is pinned and moves horizontally in response to vertical scrolling. Tablets and phones use standard document flow with each project image above its separate text panel, preventing overlap and preserving touch-friendly navigation.

The desktop project rail uses `overflow: clip` on its outer section so the sticky viewport remains attached to the page scrollport. Its section height is measured as the sticky viewport height plus the exact horizontal travel distance; this prevents the gallery from scrolling away vertically and leaving an oversized blank area.

Project previews are CSS-built visual representations of the listed projects, not captured screenshots of the live applications.
