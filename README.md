# Portfolio of Mohammad Riskhan

Source of [riskhan.me](https://riskhan.me): project case studies, skills and contact details.

Built with React 19, React Router, Vite and plain CSS. Every page is prerendered to static HTML, so it can be hosted on any static server.

## Run it

Requires Node 22.12 or newer.

```sh
npm install
npm run dev       # development server
npm run check     # lint, tests and production build
npm run preview   # serve the production build
npm run cv        # rebuild the CV PDF from cv/cv.html
```

## Edit the content

| To change | Edit |
|---|---|
| Name, email, links, education | `src/data/profile.js` |
| Projects and case studies | `src/data/projects.js` |
| Skills and their evidence | `src/data/skills.js` |
| The three layers in "How I build" | `src/data/layers.js` |
| Portrait | `public/portrait-480.webp` and `public/portrait-960.webp` (transparent, 960 × 1042) |
| CV | `cv/cv.html`, then run `npm run cv` |
| Colours, type and spacing | `src/styles/tokens.css` |

Content rules, enforced by tests where possible:

- A skill must name a project that uses it.
- A project without code cannot list features or technologies.
- Work that is not built yet goes in `planned`.

## More

- [Architecture and decisions](docs/architecture.md)
- [Deployment, headers and rollback](docs/deployment.md)
