# Portfolio — Vinayak S Nair

Simple static portfolio scaffold. Files:

- `index.html` — main page
- `css/styles.css` — styles
- `js/script.js` — small interactivity

To view locally, open `index.html` in your browser or run a simple static server, for example:

```bash
# Python 3
python -m http.server 8000

# then open http://localhost:8000
```

Extras included:

- `resume.md` — downloadable resume (edit content as needed).
- `resume.html` — printable resume page; open and use browser Print → Save as PDF to export PDF.
- `projects/basic-calculator/calculator.c` — C source for the Basic Calculator project.
- `assets/screenshots/` — placeholder screenshots used in the projects gallery; click to enlarge.
- `react/` — a minimal React CDN-based version you can open at `react/index.html`.

To try the React version locally, run a static server from the repo root and open `/react/index.html`.

Deployment
----------

GitHub Pages (static):

1. Create a new repository on GitHub and push this folder as the repo root.
2. In the repository settings -> Pages, select the `main` branch and `/ (root)` as source.
3. Save — your site will be available at `https://<your-username>.github.io/<repo>`.

Vercel (recommended for easy updates):

1. Install the Vercel CLI or connect your GitHub account on vercel.com.
2. Import the repository and deploy — Vercel will automatically serve the static site.

Notes:
- For a React build (Next.js or CRA), add build steps and set the output directory accordingly.
- If you want, I can create a `gh-pages` npm workflow or prepare a `package.json` for automatic deploys.

