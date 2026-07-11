# Gabriel Chilin Asencio Portfolio

Static portfolio website for Gabriel Chilin Asencio, built with plain HTML, CSS, and JavaScript. The site is ready to publish with GitHub Pages from the `Gabochili.github.io` repository root.

Live site URL after publishing: `https://Gabochili.github.io/`

## Files

- `index.html` - main portfolio page
- `styles.css` - responsive visual styling
- `script.js` - theme toggle, language toggle, scroll effects, and certificate lightbox
- `translations.js` - English and Spanish text
- `assets/` - images, certificates, and CV PDF

## Publish on GitHub Pages

1. Create a GitHub repository named `Gabochili.github.io` under the `Gabochili` account.
2. In GitHub, open the repository settings.
3. Go to **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/root` folder.
6. Save. GitHub will publish the site at the Pages URL it shows.

## Git Remote

```powershell
git remote add origin https://github.com/Gabochili/Gabochili.github.io.git
git branch -M main
git push -u origin main
```

The `.nojekyll` file is included so GitHub Pages serves the static assets directly.
