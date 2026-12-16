# Solly Welch portfolio

The portfolio is a Next.js static site hosted on GitHub Pages.

## Local development

Use Node.js 24 and run `npm ci` followed by `npm run dev`. Open <http://localhost:3000>.

Run `npm run lint` and `npm run build` to check changes. The production build exports the site to `out/`.

## Publishing

In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The custom domain is managed in Pages settings.

Pull requests targeting `main` run lint and build checks. Pushing commits to `main` runs the same checks and publishes the verified export. You can also run **Deploy to GitHub Pages** manually from the Actions tab with `main` selected.
