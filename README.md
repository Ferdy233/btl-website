# Bonwire Tech Lab website

Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
- `src/app/` — routes: `/`, `/about`, `/programs`, `/schools`, `/products`, `/technology-solutions`, `/contact`, `/enroll`, `/terms`, `/privacy-policy`
- `src/components/layout/` — navbar, footer
- `src/components/ui/` — buttons, section headings, page hero, CTA banner, section spacing
- `src/components/sections/` — page sections (home, about)
- `src/content/` — all site copy and data (edit text here)
- `src/app/globals.css` — design tokens (colours, radii, type scale) from Figma
- `../design-reference/` — Figma section renders + full layout metadata

Home and About are built from the Figma file; the other pages are new designs in the same style.

## Before launch
- Search for `TODO` and `DRAFT` — placeholder copy, social links, and forms (they currently open the visitor's email app; connect a form service or API route).
- Replace stand-in photos on the About page and the icon panels for AI / 3D Design / Game Development.
