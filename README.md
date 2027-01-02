# Iftekhar Ansari — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Lucide icons and Fluent UI React v9.

## Visual system

The site uses a dark editorial direction with a warm yellow, signal red and off-white palette:

- Background: near-black charcoal
- Primary accent: warm yellow (#F5C842)
- Secondary accent: signal red (#E7473C)
- Foreground: soft white (#F5F5F0)
- Texture: subtle grain, fine grid details, thin dividers and restrained accent rings

Fluent UI's `FluentProvider` supplies the customized dark theme. Fluent UI buttons and badges are used for prominent calls to action, availability, project metadata and skill tags. Layout and portfolio-specific visual treatments remain in the site stylesheet.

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
- Fluent UI theme setup: `src/main.tsx`
- Theme tokens, layout, texture, animation and responsive breakpoints: `src/index.css`

The résumé PDF and portrait assets are stored in `public/`. The site includes responsive navigation, selected scroll-reveal transitions, a subtle animated marquee, reduced-motion support, and a desktop-only cursor follower. On wide desktop screens, the selected-project gallery is pinned and moves horizontally in response to vertical scrolling. Tablets and phones use standard document flow and touch-friendly navigation.

Project previews are CSS-built visual representations of the listed projects, not captured screenshots of the live applications.
