# Gaurav Chauhan — BI Developer Portfolio

A premium, production-quality personal portfolio for **Gaurav Chauhan**, Junior Business
Intelligence Developer. Built to showcase expertise in Power BI, DAX, SQL Server, data modeling,
enterprise reporting and maritime/environmental analytics.

Light, SaaS-grade design · fully responsive · scroll-reveal animations · accessible · E2E tested.

## Tech stack

- **React 18** + **TypeScript**
- **Vite 5** (dev server & build)
- **Tailwind CSS 3** (design system)
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **Playwright** (end-to-end tests)

## Getting started

```bash
# 1. Install dependencies
npm install

# (Vite's esbuild has a postinstall step. If a warning mentions blocked
#  install scripts, approve it once:)
npm install-scripts approve esbuild

# 2. Start the dev server  → http://localhost:5173
npm run dev

# 3. Production build  → ./dist
npm run build

# 4. Preview the production build
npm run preview
```

## End-to-end tests (Playwright)

```bash
# One-time: download the browser
npx playwright install chromium

# Run the full suite (auto-starts the dev server)
npm run test:e2e

# Open the HTML report
npm run test:e2e:report
```

Tests cover: startup & console/network health, full CV content validation, desktop & mobile
navigation, project modal, resume download, external links, contact-form validation,
back-to-top, responsive overflow checks at 5 breakpoints, and screenshot capture
(saved to `test-results/screenshots/`).

## Project structure

```
src/
  App.tsx                  # Section composition
  main.tsx                 # Entry
  index.css                # Tailwind layers + base styles
  data/portfolio.ts        # Single source of truth for all CV content
  hooks/useActiveSection.ts
  components/
    Navbar.tsx  Hero.tsx  HeroVisual.tsx  About.tsx  Skills.tsx
    Experience.tsx  Projects.tsx  ProjectCard.tsx  DashboardMockup.tsx
    Education.tsx  Certifications.tsx  Achievements.tsx  Contact.tsx
    Footer.tsx  BackToTop.tsx  Reveal.tsx  SectionHeading.tsx  Icon.tsx
tests/portfolio.spec.ts    # Playwright E2E suite
public/
  Gaurav_Chauhan_Resume.pdf # Downloadable resume (the supplied CV)
  favicon.svg
```

## Notes on content integrity

- All text (summary, skills, experience, projects, education, certifications, achievements and
  contact details) is taken directly from Gaurav's CV. Nothing is fabricated.
- Dashboard visuals are **abstract CSS/SVG mockups**, not screenshots of real dashboards, and
  contain no invented business performance numbers.
- The contact form delivers messages to `gauravrajput25255@gmail.com` via
  [FormSubmit](https://formsubmit.co) (no backend / no API key). The **first** submission triggers
  a one-time activation email from FormSubmit — click its link once to start receiving messages.
- Dashboard previews are abstract mockups, not screenshots of real dashboards.

## Customising

Edit `src/data/portfolio.ts` — every section reads from it, so content updates in one place.
Colors live in `tailwind.config.js` under `theme.extend.colors`.
