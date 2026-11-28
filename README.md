# iOS Developer Portfolio

A responsive, dark Apple-inspired portfolio built with React, Vite and React Router.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
├── index.html                  # Vite HTML entry (fonts, meta tags)
├── public/                     # Static assets served as-is (favicon)
└── src/
    ├── main.jsx                # App bootstrap (React root + router)
    ├── App.jsx                 # Route definitions
    ├── pages/
    │   ├── HomePage/           # Single-page portfolio
    │   └── ResumePage/         # Print-friendly résumé (/resume)
    ├── components/
    │   ├── common/             # Reusable UI: Button, TagList, SectionHeading, PlatformIcons
    │   ├── layout/             # Header, Footer, AmbientBackground
    │   └── sections/           # Hero, Projects, Skills, About, Contact
    ├── data/                   # Editable content: profile, projects, skills, résumé, navigation
    ├── hooks/                  # useActiveSection (scroll-spy for the nav)
    └── styles/                 # Design tokens (variables.css) and global styles
```

Each component keeps its styles in a CSS file next to it.

## Customize before publishing

1. Set your email, experience and location in `src/data/profile.js`.
2. Fill in the name, contact details, experience and education in `src/data/resume.js`.
3. Review project descriptions in `src/data/projects.js` and skills in `src/data/skills.js`.

## Deploy

Run `npm run build` and deploy the `dist/` folder to Netlify, Vercel, GitHub Pages or any static host.
The résumé lives at `/resume`, so configure your host to fall back to `index.html` for unknown paths
(Netlify `_redirects`, Vercel rewrites, or a `404.html` copy on GitHub Pages).

The résumé intentionally contains placeholders for personal details and unverified employment/education history. Replace them before sharing.
