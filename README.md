# Chelsea Kate Casing — Personal Portfolio

A responsive personal portfolio for Chelsea Kate Casing, a third-year BS Computer Science student at Bohol Island State University – Candijay Campus.

**[Visit the live portfolio](https://chelsea-kate-casing-portfolio.vercel.app/)**

## What's included

- Introduction and profile photo
- Selected academic and collaborative projects
- About section and project experience
- Educational background
- Skills and areas of interest
- Contact information

## Featured projects

| Project | Focus | Status |
|---|---|---|
| Cacao Black Pod Rot Severity Classification | Collaborative thesis research on Low, Moderate, and Severe severity classes | Ongoing |
| Gender-Neutral Language Recognizer | Academic group project exploring gender-specific wording and neutral alternatives | Group project |
| Food Services and Hospitality Website | Class website project focused on local services in Guindulman | Coursework |

Project descriptions refer to group and academic work. They do not claim that every technical task was completed individually. Project artwork is illustrative, not an application screenshot.

## Design and technology

The portfolio uses a cobalt-blue and soft-neutral visual identity, editorial typography, and a responsive layout. It is built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

```bash
python -m http.server 8080
```

Open http://localhost:8080. Google Fonts are loaded from the web; the site itself does not require a JavaScript framework or package manager.

Project details and skills are maintained in `js/config.js`. The project preview artwork is in `js/art.js`, with shared UI behavior in `js/portfolio.js` and `js/effects.js`.

## Publishing

The repository's `main` branch is the source for the portfolio. The current Vercel project is:

**https://chelsea-kate-casing-portfolio.vercel.app/**

Automatic Git-based deployments are not connected to this Vercel project yet. Until that integration is enabled, publish updated repository files through a Vercel deployment.
