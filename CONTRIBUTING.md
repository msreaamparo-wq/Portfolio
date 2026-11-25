# Contributing

Thanks for taking an interest in this portfolio. Suggestions, bug reports, and small improvements are welcome.

## Run the portfolio locally

The portfolio is a static website and does not require a package installation or build step.

1. Clone the repository.
2. Open the repository folder in a terminal.
3. Start a local server:

   ```bash
   python -m http.server 8080
   ```

4. Visit [http://localhost:8080](http://localhost:8080).

The Three.js, GSAP, and font assets are loaded from external CDNs, so an internet connection is needed for the full experience.

## Making a change

- Update project details and toolkit entries in `js/config.js`.
- Place genuine project screenshots in `assets/projects/` and reference them in the relevant project's `shots` array.
- Keep project descriptions accurate. Do not present illustrative artwork as a real application screenshot or claim unverified functionality or results.
- Preserve the responsive layout and reduced-motion support.
- Keep the WebGL fallback working for visitors whose devices or browsers cannot run the 3D experience.

## Before opening a pull request

- Run the site locally and check the affected section.
- Check the page at desktop and mobile widths.
- Check that navigation, project links, and external links still work.
- Describe what changed and include screenshots for visual changes when possible.

## Publishing

The portfolio is published through the existing GitHub Pages workflow. Changes merged into `main` are published through that workflow.
