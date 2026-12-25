# Sarvesswaran S · Portfolio

A one-page personal portfolio built with **Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Framer Motion**, exported as a static site.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint
```

Deploy `out/` to any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages).

### Netlify

`netlify.toml` already holds the settings (build `npm run build`, publish `out`, Node 22), so:

1. In Netlify choose **Add new site → Import an existing project → GitHub** and pick this repository.
2. Leave the detected settings as they are and click **Deploy**.

Every push to `main` then redeploys automatically. Without Git, you can also drag the `out/` folder onto https://app.netlify.com/drop.

## Edit the content

Everything on the page comes from **`src/content/site.ts`**: name, intro, timeline, projects and case studies, skills, certifications, contact links. Change the values there; no component needs editing.

- **Portrait**: replace `public/images/portrait.webp` (keep about a 27:40 ratio) or point `portrait.src` at another file. Set `portrait: null` to show a monogram instead.
- **GitHub**: set `contact.github` to the profile URL and a GitHub link appears in Contact and in the SEO data.
- **Project code links**: set `repo` on a project and its case study shows a “View the code on GitHub” button.
- **Hobbies**: add items to `beyond.hobbies` and an "Off the clock" column appears in Beyond work.
- **Site URL**: set `NEXT_PUBLIC_SITE_URL` (used for canonical, Open Graph, sitemap and robots).

## How it is built

| Area | Where |
| --- | --- |
| Theme tokens, grain, fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Hash routing and page transitions | `src/components/portfolio.tsx`, `router.tsx` |
| Smooth scroll (Lenis), theme, motion settings | `src/components/providers.tsx` |
| Sections | `hero`, `about`, `experience`, `work`, `skills`, `achievements`, `beyond`, `contact` in `src/components/` |
| Case study view | `src/components/case-study.tsx` |
| Shared motion pieces (reveal, split words, magnetic buttons) | `src/components/ui.tsx` |

- Case studies are full views at `#work-<slug>` (for example `#work-aids`), so deep links, the back button and static hosting all work without a server.
- Light and dark themes follow the system setting, can be toggled, and are remembered.
- All motion respects `prefers-reduced-motion`.
- SEO: metadata, Open Graph image, JSON-LD `Person` data, `sitemap.xml` and `robots.txt`.

## Hosting under a sub-path

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```

For hosts that serve the export from an unknown path, build with fully relative assets:

```bash
NEXT_ASSET_PREFIX=. NEXT_PUBLIC_ASSET_BASE=. npm run build
```
