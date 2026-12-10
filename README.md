# Chelsea Kate Casing — Interactive Portfolio

A responsive personal portfolio for Chelsea Kate Casing, a third-year BS Computer Science student at Bohol Island State University – Candijay Campus.

**[Visit the live portfolio](https://chelsea-kate-casing-portfolio.vercel.app/)**

## Portfolio sections

- Introduction and profile photo
- Selected academic and collaborative projects
- About and project experience
- Educational background
- Skills and interests
- Contact information

## Interaction details

The portfolio includes animated canvas previews for projects, pointer-following light on project artwork, subtle 3D hover tilt on desktop project cards, hover states for navigation and buttons, and responsive layouts for smaller screens. Motion is reduced when the visitor has enabled the operating system's reduced-motion preference.

## Featured projects

| Project | Focus | Status |
|---|---|---|
| Cacao Black Pod Rot Severity Classification | Collaborative thesis research on Low, Moderate, and Severe severity classes | Ongoing |
| Gender-Neutral Language Recognizer | Academic group project exploring gender-specific wording and neutral alternatives | Group project |
| Food Services and Hospitality Website | Class website project focused on local services in Guindulman | Coursework |

Project descriptions refer to group and academic work. They do not claim that every technical task was completed individually. Project artwork is illustrative, not an application screenshot.

## Design and technology

The site uses a dark violet studio theme with cyan accents, expressive typography, and restrained hover interactions. It is built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

```bash
python -m http.server 8080
```

Open http://localhost:8080. Google Fonts are loaded from the web; the website itself does not require a JavaScript framework or package manager.

Project descriptions and skills are maintained in `js/config.js`. Project artwork is in `js/art.js`, with UI behavior in `js/portfolio.js`, `js/effects.js`, and `js/main.js`.

## Publishing

The repository's `main` branch contains the source. The current Vercel project is:

**https://chelsea-kate-casing-portfolio.vercel.app/**

Automatic Git-based deployments are not connected to this Vercel project yet. Future updates need to be published through a Vercel deployment unless that integration is enabled.
