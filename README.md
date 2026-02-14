# Nick Peterson — Portfolio

Personal developer portfolio site. Plain HTML/CSS/JS, no build step.

## Deploy to GitHub Pages

1. Create a repo on GitHub (e.g. `portfolio` or `njpeterson17.github.io` for a user site)
2. Push this folder:
   ```bash
   cd portfolio-site
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/njpeterson17/YOUR-REPO.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your repo
4. Set source to **Deploy from a branch**, branch `main`, folder `/ (root)`
5. Site will be live at `https://njpeterson17.github.io/YOUR-REPO/`

**For a user site:** Name the repo `njpeterson17.github.io` and it'll be available at `https://njpeterson17.github.io/`.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```
