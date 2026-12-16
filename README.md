# Guardian Health Service — Website V4

> Healthcare data, turned into action. Guardian connects healthcare data, clinical intelligence, technology, and healthcare expertise to help organizations make better decisions and take meaningful action.

## Tech Stack
- **Framework:** [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + SCSS partials (`src/styles/`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) + custom parallax hook (`useMouseParallax`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** `oxlint`

## Getting Started

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run `oxlint` checks

## Project Structure

```
├── docs/                          # Reference content documents & brand assets
├── public/                        # Static public assets (logos, team photos, UI screenshots, favicons)
├── src/
│   ├── components/
│   │   ├── common/                # Shared UI & infrastructure (ErrorBoundary, InfographicMilestoneTimeline, RibbonStepCard, ScrollToTop)
│   │   ├── hero/                  # Homepage hero section
│   │   ├── journey/               # Interactive Guardian Journey showcase
│   │   ├── layout/                # Global Header, NavDropdown, Footer
│   │   ├── platform/              # PlatformFeatureInventory matrix
│   │   └── sections/              # Homepage & company directory sections
│   ├── config/navigation.js       # Top-level navigation configuration
│   ├── data/                      # Structured datasets (productFeatures, team, milestones)
│   ├── hooks/                     # Shared React hooks (useAutoRotate, useHashNavigation, useMouseParallax)
│   ├── pages/                     # Route-split pages (Home, Platform, Solutions, Intelligence, Data Integration, Resources, Company)
│   ├── styles/                    # SCSS variables, mixins, glass/effect partials
│   ├── App.jsx                    # Lazy router configuration & legacy path redirects
│   ├── index.css                  # Tailwind v4 @theme design tokens
│   └── main.jsx                   # React entry point
├── index.html
├── package.json
└── vercel.json                    # Vercel SPA rewrite configuration
```

## Pending Integration Note (Handoff)
- **Contact / Demo Email Integration:** All contact and demo links route to `/company#contact` in `src/pages/CompanyOverviewPage.jsx` (`handleContactSubmit`). The form UI is complete and aligned with `support@itsguardian.com` and the Winter Park HQ address, and currently sets local submitted state (`setFormSubmitted(true)`). Connect `handleContactSubmit` to a serverless endpoint (such as Vercel `api/contact.js` with Resend/SMTP, excluding `/api/*` from `vercel.json` rewrites) once the recipient routing and email credentials are confirmed.

## License
Private & Confidential. All rights reserved.
