# Landing page

Public marketing page for **FloorOS** (`FloorOS Executive`, `FloorOS Manager`, and
`FloorOS Pro`). It answers a buyer's questions in order: what problem, why fix it, how it
works, then real screens, features per role and security. The main button is **Book a
walkthrough**; signing in is in the top bar.

- Next.js with `output: "export"`: `next build` writes plain static files to `out/`.
- Server components, except the screenshot tabs (`use-cases.tsx`), the clips (`clip.tsx`) and the
  light/dark button (`theme-toggle.tsx`). Illustrations are inline SVG
  drawn at build time; scroll reveals are CSS only and switch off with reduced motion.
- Light and dark themes follow the visitor's system setting, until they press the button in the
  top bar. The choice is kept in their browser (`src/theme-script.ts`).

## Edit

Links and the contact form settings live in [`src/site.ts`](src/site.ts). Each section is one file in
[`src/components`](src/components); the page order is in [`src/app/page.tsx`](src/app/page.tsx).

```
pnpm install
pnpm dev          # http://localhost:3400
pnpm typecheck
pnpm build        # static site in out/
```

## Content

The page describes **released** features only: what is on https://prod.flooros.dev and in the
latest Android release. No prices, plan names or iPhone dates. What was checked last, and what
is left, is in `docs/content-sync.md` of the app's repository.

- **Screenshots** (`public/screenshots/`) are copies of `docs/demo/screenshots/` there: 1600 x
  1000, dark mode, seeded demo data with live mode running. The phone ones are 720 x 1616, from
  the real Android app. Retake them there first (`docs/demo/capture/README.md`), then copy.
- **Clips** (`public/clips/`) are copies of `docs/demo/clips/` there: silent H.264, with each
  clip's first frame as a JPEG. They load and play only while on screen, can be paused, and
  wait for a press when the visitor prefers reduced motion.
- **App QR code** (`src/components/app-qr.tsx`) holds `androidAppUrl` from `src/site.ts`. If that
  link changes, make the path again with the `qrcode` package (`create(url, {
  errorCorrectionLevel: "L" })`, one `M x y h w v1 h-w z` per run of dark modules) and scan it
  with a phone before publishing.

## Contact form

The **Contact us** section posts a plain HTML form to [Web3Forms](https://web3forms.com), which
emails each message to the project inbox and sends the visitor back to `/thanks`. No server and
no client code on our side.

1. Create a free access key at https://web3forms.com with the project inbox address; the key
   arrives by email. The address itself is never written in this repo or on the page.
2. In Vercel, add `NEXT_PUBLIC_WEB3FORMS_KEY` with that key (Production and Preview) and
   redeploy. The key is public by design: it can only send mail to that inbox.

Without the key the form shows but its Send button is off. On the free plan the
`/thanks` redirect must stay on the site's own domain, so keep `NEXT_PUBLIC_SITE_URL` (or the
Vercel production domain) pointing at the domain visitors use.

## Deploy on Vercel (free Hobby plan)

1. In Vercel, **Add New → Project** and import
   `ksongProjects/production_floor_landing`. Vercel detects Next.js and pnpm from the repo.
2. Leave build and output settings at their defaults and deploy.
3. Optional: add a custom domain; set `NEXT_PUBLIC_SITE_URL` if it differs from the Vercel
   production domain (used for social cards, robots and sitemap).

`vercel.json` adds basic security headers. Production deploys follow `main`; other branches get preview URLs.

The page links to the production platform at
https://prod.flooros.dev; it does not call it. The only outside call is the contact form post to Web3Forms.
