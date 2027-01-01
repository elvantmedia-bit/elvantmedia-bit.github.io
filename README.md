# Elvant Media

A static marketing website for Elvant Media, a website studio for independent UK Pilates and yoga studios.

This is the public Elvant Media marketing site, hosted on GitHub Pages.

## Local preview

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`. Vite is configured with `base: './'` so the site can be served from a GitHub Pages project path.

Hash routes keep extra pages on the same static site:

- `#concept-work` — gallery of fictional concept studio websites
- `#concept-reformer` — Mira Reformer concept site
- `#concept-hot-yoga` — Noor Heat concept site
- `#concept-minimal-yoga` — Field & Form concept site
- `#studio-demo` — redirects to the Mira Reformer concept site

Image credits and the Pexels licence note are in `docs/image-credits.md`.

Draft terms for later owner review are kept in `docs/draft-terms.md`. They are not published on the website.

## Updating live content

- `public/data/releases.json` — stored release notes. The homepage no longer shows a countdown.
- `public/data/instagram-feed.json` — stored Instagram posts. The homepage links to Instagram from the footer and no longer reprints older social-offer posts.

Founding availability is controlled in `src/content.ts`:

- `FOUNDING.websitePlacesRemaining`
- `FOUNDING.carePlacesRemaining`

Update those values by hand when a founding place is taken.

## Optional Instagram sync

`.github/workflows/sync-instagram.yml` can refresh `public/data/instagram-feed.json` on a daily schedule or by manual run. It needs no paid service.

If none of these repository secrets are set, the workflow exits cleanly and leaves the current feed file unchanged:

- `INSTAGRAM_ACCESS_TOKEN` and `INSTAGRAM_USER_ID`
- or `BUFFER_ACCESS_TOKEN`

Until a token is added, update `public/data/instagram-feed.json` by hand.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the static site and deploys it with GitHub Pages when changes land on `main`, or when the workflow is run manually.

GitHub Pages is served from the **GitHub Actions** workflow. A merge to `main` builds and deploys the site.

## Links used on the site

- Enquiry form: https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form
- Privacy policy: https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit
- Email: elvantmedia@gmail.com
- Instagram: https://www.instagram.com/elvantmedia2026/
