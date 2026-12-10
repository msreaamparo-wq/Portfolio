# Chelsea Kate Casing — Personal Portfolio

A responsive portfolio for Chelsea Kate Casing, a third-year BS Computer Science student at Bohol Island State University – Candijay Campus.

**[Visit the live portfolio](https://chelsea-kate-casing-portfolio.vercel.app/)**

## Sections

- Introduction and profile photo
- Selected academic and collaborative projects
- About and project experience
- Educational background
- Skills and interests
- Contact information

## Featured projects

| Project | Focus | Status |
|---|---|---|
| Cacao Black Pod Rot Severity Classification | Collaborative thesis research on Low, Moderate, and Severe severity classes | Ongoing |
| Gender-Neutral Language Recognizer | Academic group project exploring gender-specific wording and neutral alternatives | Group project |
| Food Services and Hospitality Website | Class website project focused on local services in Guindulman | Coursework |

Project descriptions refer to group and academic work. They do not claim that every technical task was completed individually. Project artwork is illustrative, not an application screenshot.

## Design and interaction

The site uses a warm paper-and-ink palette with a restrained red accent, editorial typography, open project rows, and small hover details. Project previews are drawn on canvas. Hover interactions are intentionally subtle: preview images move slightly, project rows respond to the pointer, and links, timeline entries, and skill tags change on hover.

It is built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

```bash
python -m http.server 8080
```

Open http://localhost:8080. Google Fonts are loaded from the web; the website itself does not require a JavaScript framework or package manager.

Project descriptions and skills are maintained in `js/config.js`. Project artwork is in `js/art.js`, with UI behavior in `js/portfolio.js` and `js/effects.js`.

## Publishing

The repository's `main` branch contains the source. The current Vercel project is:

**https://chelsea-kate-casing-portfolio.vercel.app/**

Automatic Git-based deployments are not connected to this Vercel project yet. Future updates need to be published through a Vercel deployment unless that integration is enabled.
