# Architecture

## Structure

```text
src/
  data/         Content. No JSX.
  lib/          Plain functions: page metadata
  components/   Page sections and shared parts
  pages/        One component per route
  styles/       Design tokens first, then base, layout and sections
  entry-client.jsx, entry-server.jsx
scripts/        Prerendering, CV and screenshot tools
tests/          Unit, content and rendering tests
```

Pages use components, components use `data` and `lib`, and nothing points back up.

## Build

1. `vite build` creates the browser bundle.
2. `vite build --ssr` creates a temporary server bundle.
3. `scripts/prerender.mjs` writes one HTML file per route with its own title, description, canonical URL and Open Graph tags, plus `404.html` and `sitemap.xml`.

## Decisions

| Decision | Reason |
|---|---|
| Prerender instead of a client-only app | Search engines and link previews get real content. The previous version sent an empty page. |
| Hydrate only when the HTML matches the URL | The current host answers unknown paths with the home page. Hydrating that HTML on another route would break, so the app renders from scratch there. |
| Plain CSS with tokens instead of Tailwind | The site is small. One token file holds every colour and size. |
| Email link instead of a contact form | The old form only opened the visitor's email app. A link and a copy button do the same without pretending to send anything. |
| No photo-sequence background | It shipped about 5.8 MB of images and reduced text contrast. |
| One dark theme | The design is built around a dark studio portrait. A light version would lose the scene, so there is no theme switch. |
| Fixed scene behind the home page | `Scene.jsx` stays still while the sections scroll over it, and shows again behind the contact section. |
| 3D with CSS transforms instead of a WebGL library | The blocks are plain elements, so the 3D adds no JavaScript library and the text in it stays sharp. |
| One card layout for every project | Visitors learn it once. The picture is always first and the text always second. |
| Skills in a table | Level and area are both visible without a legend. |

## Accessibility

Semantic landmarks, a skip link, visible focus, focus moved to the new page on navigation, no animation or pointer movement when reduced motion is set, 3D blocks hidden from screen readers with the same content as text, and status that never depends on colour alone. Target: WCAG 2.2 AA.
