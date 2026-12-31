# Elvant Media

A static marketing website for Elvant Media, a website studio for independent UK Pilates and yoga studios.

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

Hash routes keep extra pages on the same static site:

- `#studio-demo` — fictional 3D studio website demonstration
- `#terms` — draft terms and conditions for owner review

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

Before the first public deploy:

1. Review the built site and screenshots.
2. Confirm every enquiry, privacy, email, Instagram, and terms link.
3. Review the draft terms and conditions.
4. Enable GitHub Pages with **GitHub Actions** as the source.
5. Merge to `main` only after the content is approved.

## Links used on the site

- Enquiry form: https://airtable.com/appo6tKDIPuFjMwVE/pagEIXUM5m4bGKl7P/form
- Privacy policy: https://docs.google.com/document/d/1BfcHfuJq2LjxLdyyHdyFlXBnwTvrDsZt0-4acLgSQzs/edit
- Email: elvantmedia@gmail.com
- Instagram: https://www.instagram.com/elvantmedia2026/
