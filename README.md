# wholeinone.cc

The public landing page of WholeInOne, in Traditional Chinese (`/`) and English (`/en/`). It is an Astro site. A push to `main`
builds it and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

```bash
pnpm install
pnpm run dev     # local preview
pnpm run build   # writes dist/
```

- The page text is in `src/copy.ts`, in both languages.
- The logo and the page icon come from the WholeInOne brand pack.
