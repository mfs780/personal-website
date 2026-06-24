# Mohammad Fahad Sheikh — Personal Site

Static personal site / online resume. Pure HTML, CSS, and a tiny bit of JS — no build step.

## Local preview

```sh
# any static server works
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a new public repo. The simplest option is to name it `<your-username>.github.io` — it will publish at `https://<your-username>.github.io/`.
2. Push this folder:
   ```sh
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin git@github.com:<your-username>/<repo>.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`** → Save.
4. Wait a minute, then visit `https://<your-username>.github.io/` (or `.../<repo>/` if not using the `username.github.io` repo name).

The `.nojekyll` file is included so GitHub Pages serves the files as-is.

## Custom domain (optional)

Add a `CNAME` file with just your domain (e.g. `fahadsheikh.com`) and configure DNS per GitHub's docs.

## Files

- `index.html` — page content
- `styles.css` — styling
- `script.js` — scroll reveal + small parallax
- `Mohammad_Fahad_Sheikh_Resume.pdf` — downloadable PDF resume
- `.nojekyll` — tells GitHub Pages to skip Jekyll
