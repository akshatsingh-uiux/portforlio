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

## Before you publish

Open `index.html` and replace these three placeholders in the Contact section:

1. `YOUR_EMAIL@example.com` (two places: the `mailto:` link and the visible email text)
2. `YOUR_GITHUB_USERNAME` (GitHub link)
3. `YOUR_LINKEDIN_ID` (LinkedIn link)

In the Experience section, add your dates and a few lines on what you actually did at GTL Softwares and Maglinc.

Also read the four project descriptions and edit them so they match what each project really does. Add a link to a repo or demo inside each project's `foot` line when you have one.

## Publish on GitHub Pages

1. Create a repository named `Portfolio` (or any name).
2. Upload all the files in this folder to the root of the repository.
3. Go to Settings > Pages, choose the `main` branch and the `/ (root)` folder, then save.
4. Wait a minute, then open the live site link above.

## Notes

- The spinning name and the Earth stop animating for visitors who have "reduce motion" turned on in their device settings.
- Fonts (Fraunces, DM Sans, DM Mono) load from Google Fonts. If they are blocked, the page falls back to Georgia and system fonts.
- The page works without JavaScript except for the Earth, the menu on phones, and the copy button.
