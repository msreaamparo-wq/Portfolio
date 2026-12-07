# Chelsea Kate Casing — Personal Portfolio

A personal portfolio website for Chelsea Kate Casing, built with HTML, CSS, and vanilla JavaScript. It presents her academic background, skills and interests, and selected collaborative projects.

**[Open the portfolio](https://msreaamparo-wq.github.io/Portfolio/)**

## Portfolio sections

- Introduction and personal profile
- About and educational background
- Skills and areas of interest
- Academic and collaborative projects
- Contact information

## Featured projects

| Project | Focus | Status |
|---|---|---|
| Cacao Black Pod Rot Severity Classification | Collaborative thesis research on Low, Moderate, and Severe severity classes | Ongoing |
| Gender-Neutral Language Recognizer | Academic group project exploring gender-specific wording and neutral alternatives | Group project |
| Food Services and Hospitality Website | Class website project focused on local services in Guindulman | Coursework |

Project descriptions refer to group and academic work. They do not claim that every technical task was completed individually. The project artwork is illustrative rather than an application screenshot.

## Run locally

No build step or package installation is required:

```bash
python -m http.server 8080
```

Open http://localhost:8080. The typefaces and visual effects load from external CDNs, so an internet connection is needed for the full visual experience.

Edit `REA.projects` and `REA.toolkit` in `js/config.js` to update project details and skills. Replace `assets/chelsea-placeholder.svg` with a genuine profile photo when available, and update the image reference in `index.html`.

## Publishing

The repository uses its existing GitHub Pages setup. Changes pushed to `main` will publish according to that configuration.
