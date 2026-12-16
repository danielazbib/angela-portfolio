# Angela Fernanda Sanchez — Portfolio

**Redesign (Dec 2026):** "Queens-born scrapbook" in a theatre. A red velvet curtain opens on
the home page (once per visit, replayable from "Curtain call" in the footer, skipped with
Reduce Motion), a marquee of proof points, featured "acts", sticky-note process cards and
polaroids. Look and copy follow `DESIGN.md` and the MVP wireframe. Fonts: Instrument Serif,
DM Sans, DM Mono, Mrs Saint Delafield. Presentation data (order, colors, stats, filters)
lives in `src/data/showcase.js`; case-study copy stays in `src/data/projects.js`.

A clean, recruiter-friendly React rebuild of the original Wix site
(`angelasanchez2019.wixsite.com/mysite`). Built with **Vite + React 19 + React Router**,
plain CSS (no heavy UI framework), and zero unnecessary dependencies for fast load times.

See **[MIGRATION_NOTES.md](./MIGRATION_NOTES.md)** for a full record of what content was
migrated, what was intentionally left out, and two things that need your confirmation
(a resume-link discrepancy on the original site, and a typo in the original bio copy).

## Pages built

| Route | Page | Content |
|---|---|---|
| `/` | Home | Hero intro, 3 featured projects, resume CTA |
| `/about` | About | Full bio, "designed my own degree" story, resume CTA |
| `/work` | Work | Grid of all 9 real case studies |
| `/work/:slug` | Project detail | Full case study (text, images, links, "next project") |

Sitewide header (nav + LinkedIn icon) and footer (email + LinkedIn) match the original
site's persistent contact info.

## Run it locally (preview before deploying)

Requirements: [Node.js](https://nodejs.org/) 18+ and npm.

```bash
npm install
npm run dev
```

Then open the URL it prints (usually **http://localhost:5173**) in your browser. This is
a live preview — click through Home → About → Work → any project, and resize your
browser to check the mobile layout, before anything goes live.

> **Please double check images load for you.** They're hotlinked from Angela's original
> Wix media CDN so no content is invented, but this sandbox's network couldn't fetch
> images to visually confirm during the build. If any are broken, see the "Image hosting
> note" in `MIGRATION_NOTES.md`.

To sanity-check the production build locally:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/     Header, Footer, Layout, ProjectCard, ProjectSections, ScrollToTop
  data/            siteContent.js (home/about/contact copy), projects.js (all 9 case studies)
  pages/           Home, About, Work, ProjectDetail, NotFound
  data/showcase.js featured order, colors, filter tags and headline stats
  styles/          global.css (all styles and design tokens)
```

All content lives in `src/data/` — to edit copy, links, or add a project, you only need
to touch `siteContent.js` / `projects.js`, not the components.

## Deployment

The app is a static site (no server/backend needed), so any static host works. This repo
is already a git repository with one commit (`git log` to see it) — you just need to push
it to your own GitHub account and connect Vercel. Total time: about 5 minutes.

### Step 1 — Push to your GitHub account
1. Go to [github.com/new](https://github.com/new) and create a new **empty** repository
   (don't initialize it with a README/license/gitignore — this project already has
   those). Name it whatever you like, e.g. `angela-portfolio`.
2. In a terminal, inside this project folder, run the 3 commands GitHub shows you under
   "…or push an existing repository from the command line", which look like:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```
   (This repo is already committed and already on branch `main`, so you mainly need the
   `remote add` + `push` lines — git will tell you if a step is redundant.)

### Step 2 — Connect Vercel (recommended host)
1. Go to [vercel.com/new](https://vercel.com/new) and sign in **with your GitHub
   account** (this also grants Vercel permission to auto-deploy future pushes).
2. Import the repo you just pushed.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output
   directory `dist` (both auto-detected — `vercel.json` is already included with the SPA
   rewrite rule it needs).
4. Click **Deploy**. In about a minute you'll get a live URL like
   `https://angela-portfolio.vercel.app` — this is what you'd put on LinkedIn/your resume
   (a custom domain can be attached later under the project's "Domains" settings).

From now on, **any future change you push to the `main` branch on GitHub will
automatically redeploy on Vercel** — that's the "develop in the future" workflow: edit
code (e.g. `src/data/projects.js` to add a new project) → `git commit` → `git push` →
Vercel rebuilds automatically within ~60 seconds.

**Live site:** https://angela-portfolio-ashy.vercel.app
**GitHub repo:** https://github.com/danielazbib/angela-portfolio

### Alternative hosts
Netlify and GitHub Pages both work too if you'd rather use one of those instead of
Vercel — see below.

**Netlify**
1. Push this folder to a GitHub repo (Step 1 above).
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an
   existing project" → pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. You'll get a URL like `angela-portfolio.netlify.app`.
   (`public/_redirects` is already included with the SPA rewrite rule it needs.)

**GitHub Pages** (free, on your GitHub username, no Vercel/Netlify account needed)
1. Push this folder to a GitHub repo named e.g. `angela-portfolio` (Step 1 above).
2. If your repo name isn't `angela-portfolio`, edit the `build:ghpages` script in
   `package.json` to match: `VITE_BASE_PATH=/<your-repo-name>/`.
3. Run:
   ```bash
   npm run deploy
   ```
   This builds the site with the correct base path and pushes `dist/` to a `gh-pages`
   branch using the `gh-pages` package (already installed as a dev dependency).
4. In your GitHub repo settings → Pages, set the source to the `gh-pages` branch.
5. Your live URL will be `https://<your-username>.github.io/<your-repo-name>/`.

All three options give you a free, shareable HTTPS URL suitable for a LinkedIn profile
and resume. Vercel/Netlify URLs are shorter and cleaner if you don't have a custom
domain; either can also have a custom domain attached later (e.g. `angelasanchez.com`)
under their dashboard's "Domains" settings.

## Manual follow-ups for you

1. **Confirm the resume link** — see the flagged discrepancy in `MIGRATION_NOTES.md`.
2. **Verify all images load** when you run `npm run dev` — they're hotlinked from the
   original Wix CDN; let us know if any are broken so we can self-host them instead.
3. **Decide on `/about-5`** — the leftover, unedited Wix template page — confirm it's
   safe to leave out (see `MIGRATION_NOTES.md`).
4. **Pick a deploy target** (Vercel is the easiest) and, optionally, a custom domain.
5. Once live, update the URL on your LinkedIn profile ("Contact info" → Website) and on
   your resume.
