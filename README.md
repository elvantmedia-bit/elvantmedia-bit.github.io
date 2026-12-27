# Elvant Media

A static marketing website for Elvant Media, a UK Instagram and studio-website studio for independent Pilates and yoga studios. Starter is Instagram-only. Growth and Premium include a custom studio website.

This site is ready to host on GitHub Pages after the content has been reviewed and approved. Do not enable a public Pages deployment until that approval is given.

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

The in-site 3D example studio page lives at `#studio-demo`. Hash routing keeps it on the same static site, so direct links, browser back, and browser forward all work without a server rewrite.

## Updating live content

Two JSON files drive content that can change without editing the page layout:

- `public/data/releases.json` — upcoming feature and offer drops, each with `title`, `tagline`, `type`, and `releaseAt`
- `public/data/instagram-feed.json` — the latest posts shown in the `@elvantmedia2026` section

After GitHub Pages is enabled, edit either file, commit, and merge to `main`. The Pages workflow rebuilds the static site, and the live pages pick up the new countdown items or Instagram cards.

The site also keeps a built-in fallback copy of both files, so a missing or unreadable JSON file does not break the page.

## Optional Instagram sync

`.github/workflows/sync-instagram.yml` can refresh `public/data/instagram-feed.json` on a daily schedule or by manual run. It needs no paid service.

If none of these repository secrets are set, the workflow exits cleanly and leaves the current feed file unchanged:

- `INSTAGRAM_ACCESS_TOKEN` and `INSTAGRAM_USER_ID`
- or `BUFFER_ACCESS_TOKEN`

Until a token is added, update `public/data/instagram-feed.json` by hand.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the static site and deploys it with GitHub Pages when changes land on `main`, or when the workflow is run manually.

Before the first public deploy:

1. Review the built site and screenshots.
2. Confirm every enquiry, privacy, email, and Instagram link.
3. Enable GitHub Pages with **GitHub Actions** as the source.
4. Merge to `main` only after the content is approved.

## Links used on the site

- Enquiry form: https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form
- Privacy policy: https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit
- Email: elvantmedia@gmail.com
- Instagram: https://www.instagram.com/elvantmedia2026/
