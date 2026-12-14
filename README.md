# Threatitect — website

React 18 + Vite 5 + Tailwind CSS 3 + Framer Motion 11.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Deploy to Vercel

Import the repo in Vercel. It detects Vite automatically (build: `npm run build`, output: `dist`).
`vercel.json` adds the SPA rewrite and long-term caching for hashed assets.
Optionally set `VITE_FORM_ENDPOINT` (see `.env.example`) so the contact form posts to a form service;
without it the form opens the visitor's email app with the message prefilled.

## Deploy to GitHub Pages

Pushes to `main` automatically build and deploy the site to:
`https://yashcoder25.github.io/ththreatitect/`

## Editing content

All copy lives in `src/data`, so you rarely need to touch components:

| File | Drives |
| --- | --- |
| `site.js` | Name, tagline, description, nav, contact details, social links |
| `pillars.js` | About section (Technology / Cybersecurity / GRC) |
| `solutions.js` | Solution cards and hero map |
| `services.js` | Service cards (listed inside solutions) |
| `approach.js` | How it works |

Before launch:
- Replace the placeholder email and social URLs in `site.js` (marked `TODO`).
- Replace `https://threatitect.com/` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your domain.

## Threat film

`src/assets/threat-film.mp4` is an original animation with a synthesized ambient score and no voiceover.
Edit the scenes in `scripts/make_film.py`, then run `python3 scripts/make_film.py` (needs Pillow, numpy,
ffmpeg and the Montserrat variable font; set `FONT=/path/to/the.ttf`).

## Colors

White `#FFFFFF`, ice `#F1F5F9`, navy `#0A2540`, cobalt `#0066FF`, slate `#334155` (see `tailwind.config.js`).

## Structure

```
src/
  assets/          logo.svg
  components/
    layout/        Navbar, Footer, Loader, CustomCursor, ScrollProgress, Logo
    sections/      Hero, HeroCanvas, ThreatFilm, SecurityMap, About, Solutions, Features, Workflow, Technology, CallToAction, Contact
    ui/            Section, Button, GlassCard, Reveal, ScrambleText, BackgroundGlow
  data/            all site content
  hooks/           useScramble, useScrollSpy, useMediaQuery, useLockBodyScroll, useScrolled
  pages/           Home, NotFound
```

## Accessibility

Skip link, semantic landmarks, labelled form fields with live status messages, visible focus rings,
Escape closes the mobile menu, and all motion (scramble text, marquee, cursor, reveals) respects
`prefers-reduced-motion`. The custom cursor only runs on mouse/trackpad devices.
