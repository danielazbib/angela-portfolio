# Migration Notes: Wix → React

Source: `https://angelasanchez2019.wixsite.com/mysite` (Home, About, Work, and all 9 linked
project pages under Work).

## What was migrated (verbatim, content-wise)
- **Home** — hero heading, subheading summary (synthesized from About bio for a proper
  homepage intro — see "Content decisions" below), hero image, resume CTA.
- **About** — full bio copy (all 3 paragraphs), "Fun Fact — I designed my own degree"
  section, "Strategic Marketing / Cultural and Media Insights" section, both photos,
  resume CTA.
- **Work** — all 9 real case studies, each migrated to its own detail page:
  1. "Keep Playing, See What Happens" (LEGO)
  2. Gabby's Dollhouse: The Movie (LEGO)
  3. LEGO YouTube Shorts
  4. Meme Gallery (LEGO) — all sub-sections (Lofi Guy, Project Carol, OG Memes, Babby
     Minifig, Consider Us Confused, FIFA Reactive)
  5. Sex After Covid (NYC Department of Health)
  6. The Power of Black Scientists (STEAM Urban)
  7. Motel 6 (MAIP Fellowship)
  8. CUNY Cheap Eats
  9. 88 International Rebrand
- **Contact** — email (`angelasanchez2019@gmail.com`) and LinkedIn link, carried into a
  sitewide footer + header icon (on the original, these appeared on every page).
- **Images** — every image on every migrated page is pulled from the original Wix media
  CDN URLs (`static.wixstatic.com`) so nothing is a stand-in — these are Angela's real
  photos/screenshots/campaign assets. A couple of gallery components on the Wix site
  showed the same slide twice while looping (e.g. "1/5" carousels); duplicates were
  removed and only the unique frames were kept.

## Content decisions / light copyediting
Per the request for a clean, recruiter-ready site, a handful of obvious typos in the
original source text were corrected for polish. No facts, claims, numbers, or meaning
were changed or invented:
- "Memem Gallery" → "Meme Gallery"
- "campign" → "campaign"
- "pallet" → "palette"
- "I'm over simulated" → "I'm over stimulated" (meme reference)
- "this is who are asking" → "this is who I'm asking" (meme trend reference)
- Minor punctuation/spacing cleanup throughout.
- The About page's third paragraph read "...to create work that is not only but also
  inclusive and representative" in the live source (an apparent dropped word from the
  original Wix editor). It was tightened to "...to create work that is inclusive and
  representative" to read cleanly — flagging this here in case Angela wants to add back
  whatever the missing phrase was meant to be (e.g. "not only entertaining but also...").
- The homepage's supporting sentence ("Creative & social marketing strategist crafting
  inclusive...brands including...") was written to summarize/introduce the site for a
  first-time visitor, since the original Wix homepage had almost no body copy of its own
  (just a headline + "Take a Look" button) — everything it's built from (brand names,
  focus areas) is pulled directly from the real About page bio, nothing new was invented.

## What was intentionally left out
- **`/about-5`** — a second "About" page in the Wix site's nav ("More" menu). It was
  confirmed to be **unedited Wix template boilerplate** (placeholder "This is your About
  Page..." text, fake `wix.com`/`mysite.com` social links and phone number). Since it
  contains no real content about Angela, it was not migrated. Let us know if this page
  was meant to hold different, real content — happy to add it back in.

## Flagged discrepancy (needs your input)
- The **Home** page and **About** page on the live Wix site link to two *different*
  resume PDFs:
  - Home → `.../26e8d4_9373019622dc416bb056dadcbf85fc20.pdf`
  - About → `.../26e8d4_42b1f3c5f9594e3e95debbd4de50fbd9.pdf`
  - This rebuild uses the **About page's resume link** everywhere (Home CTA + About CTA)
    since About is the primary bio page, but please confirm that's the current résumé —
    if the Home one is actually more up to date, tell us and it's a one-line data change
    in `src/data/siteContent.js` (`about.resumeHref`).

## Image hosting note
Images are currently **hotlinked** from Angela's original Wix CDN (`static.wixstatic.com`)
rather than downloaded into this repo. This was a deliberate choice to guarantee no image
was invented or substituted — every image you see is the real, original asset. Two things
to know:
1. This build environment's sandbox blocks all outbound image requests (even to
   google.com), so images could not be visually spot-checked from here — only the HTML/
   text of Wix pages was fetchable. The image URLs were extracted directly from the live
   page markup and are correctly formed, but please double-check they render for you
   when you run `npm run dev` (see below).
2. If any images don't load, or you'd rather not depend on Wix's CDN long-term (Wix could
   remove them if the Wix site is ever deleted), download the originals and drop them into
   `src/assets/`, then swap the URLs in `src/data/projects.js` / `src/data/siteContent.js`
   for local imports. Happy to do this migration for you if you upload the image files.
