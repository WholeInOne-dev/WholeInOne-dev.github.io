# wholeinone.cc

The public landing page of WholeInOne, in Traditional Chinese (`/`) and English (`/en/`). It is an Astro site. A push to `main`
builds it and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

```bash
pnpm install
pnpm run dev     # local preview
pnpm run build   # writes dist/
```

- The page text is in `src/copy.ts`, in both languages. A feature card describes a shipped feature; the roadmap section lists
  only work that has not started.
- The product screenshots are in `src/assets/shots/`. Each one is a capture of the product UI with sample data. The build makes
  AVIF and WebP versions. To replace a screenshot, keep its file name.
- The logo and the page icon come from the WholeInOne brand pack.
