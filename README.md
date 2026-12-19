# Gang360 Profile Builder

A copy of the Gang360 member profile chat (8 chapters, 38 questions, guided by "Trinity").
Plain HTML, CSS and JavaScript in `public/`. No build step.

Copied from https://sm360profilebuilder.netlify.app/ with Netlify's injected badge script and comment removed.

## Status

- Screens, questions, draft saving and review work entirely in the browser (from reading the code; not yet run here).
- **Submit has no backend yet.** It posts to `/.netlify/functions/submit-profile`, which this repo does not include,
  so submitting shows an error and the answers stay saved on the device. Nothing is sent to the original pilot database.
