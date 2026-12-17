# Deutsche Stiftung für Bildung und Entwicklung — Syria

Trilingual (DE / AR / EN) institutional website for a nationally registered Syrian foundation.
Editorial Swiss-grid layout, hairline rules, restrained motion, full RTL support.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (custom palette: Alabaster `#F6F4EF`, Obsidian `#101211`, Forest `#123527`, Terracotta `#D96636`, Sage `#E3EBE6`)
- Framer Motion for reveals, parallax and drawer transitions
- Lucide React icons
- Fonts: Plus Jakarta Sans, Space Grotesk, JetBrains Mono, IBM Plex Sans Arabic

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle in dist/
npm run preview  # serve dist/ at http://localhost:4173
```

## GitHub Pages

The `main` branch deploys automatically through `.github/workflows/deploy.yml`.
The Vite base path is configured for the `shadowfit1980/dsbe-website` project
site at `https://shadowfit1980.github.io/dsbe-website/`.

## Structure

```
src/
  App.tsx                 section composition
  components/             Nav, Hero, Mandate, Pillars, Programs, FieldGallery, SyriaMap,
                          Grants, Transparency, Updates, Feedback, EditorialStudio,
                          Footer, shared ui.tsx
  content/                de.ts, en.ts, ar.ts (full Copy), types.ts, images.ts,
                          visual.ts, experience.ts, site.json
  context/                LanguageContext (persisted "dsbe-lang"), SiteContext
  index.css               design tokens, grid, form fields, slider, motion helpers
public/downloads/         Foundation Profile, Registration Summary,
                          Compliance & Safeguarding (real PDFs)
public/images/            Licensed regional photographs, responsive WebP variants
public/image-credits.html Full photo attribution, original sources and licenses
```

## Content & legal references

- Registration decree **Nr. 3185 Q.T.R.**, issued **10.11.2026** (30.05.1448 AH)
- Issuing authority: Ministry of Social Affairs and Labor, signed by **Hind Qabawat**
- Seat: **Rif Dimashq** — mandate covering all governorates
- 4 pillars, 6 statutory goals, 6 flagship programs

All copy lives in `src/content/*.ts`; edit those files to change wording in a language
without touching components. Arabic strings containing Latin legal tokens use an
invisible LRM after `Q.T.R.` to keep bidirectional rendering correct.

## Accessibility

- WCAG AA contrast verified with axe-core in DE, AR and EN (0 violations)
- Keyboard-operable program drawer (focus trap, Escape, focus restore), filters and map list
- Skip link to `#main`, visible focus rings, `aria-live` form status

## Notes

- The visual gallery features seven real photographs from Syria, Lebanon and
  Jordan, explicitly identified as regional context rather than the foundation's
  own project documentation. Sources, attribution, licenses and image processing
  notes are published at `/image-credits.html`.
- Motion includes an editorial hero collage, scroll parallax, count-up statistics,
  card reveals and hover interactions, and manual image transitions in the gallery.
  Reduced-motion preferences disable the new decorative motion; the gallery does
  not autoplay. Its image drawer supports keyboard focus management and Escape.
- Images are served locally with mobile and thumbnail WebP variants. The gallery
  is code-split from the initial application bundle.
- Feedback includes clearly labelled demonstration reviews and a five-star form.
  With an HTTPS endpoint added to `src/content/site.json`, feedback and partnership
  enquiries can be acknowledged by a receiving service. Until then, both flows
  prepare a local email and never claim delivery.
- The Editorial Studio at `#studio` prepares the public contact links, phone number,
  form endpoint and update data as a downloadable JSON file. It is intentionally a
  local editing aid; publishing still happens through a reviewed GitHub commit.

- Forms are front-end only: the inquiry form validates locally and composes a
  `mailto:` message for `grants@dsbe-syria.org`; nothing is transmitted by the site.
- Language choice is stored in `localStorage` and updates `<html lang/dir>`, the
  document title and meta description.
