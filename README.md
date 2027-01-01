# Akshat Singh | Portfolio

A single-page portfolio in a cream and gold theme, with a 3D spinning name and a slowly rotating dotted Earth. Plain HTML, CSS and JavaScript. No build step, no frameworks.

Live site (after you publish): `https://YOUR_GITHUB_USERNAME.github.io/Portfolio/`

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page: hero, About, Skills, Projects, Education, Contact |
| `style.css` | All styling. Colors and fonts are variables at the top (`:root`) |
| `script.js` | Mobile menu, scroll progress bar, reveal animations, active nav link, copy-email button |
| `earth.js` | The canvas Earth (land data included in the file) |
| `favicon.svg` | Browser tab icon |



## Notes

- The spinning name and the Earth stop animating for visitors who have "reduce motion" turned on in their device settings.
- Fonts (Fraunces, DM Sans, DM Mono) load from Google Fonts. If they are blocked, the page falls back to Georgia and system fonts.
- The page works without JavaScript except for the Earth, the menu on phones, and the copy button.
