# BSED 2213 — Introduction to Linguistics

Class website for BSEd major in English, UPHSD Molino Campus, 2nd Semester, AY 2026–2027. One page, no build step.

Maintained by Carlo S. Villalona, LPT, PhD · carlo.villalon@perpetualdalta.edu.ph

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site: content, styles, and script |
| `assets/hero.jpg`, `assets/hero-sm.jpg` | Banner (desktop and phone versions) |
| `assets/professor.jpg` | The professor's portrait |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Publish on GitHub Pages

Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, **Branch** to `main` and folder `/ (root)`, then **Save**. After a minute or two the site is live at `https://carlovillalona.github.io/BSED2213-Intro2Linguistics/`.

## Before you share the link

- **Drive sharing.** The page links to the syllabus, the Weekly Modules folder, and the Course Presentations folder in Google Drive. Share those (not the whole course folder, which holds the Assessment Pack and answer keys) with your students, or students will see "Request access".
- **The page is public.** Anyone with the address can open it. It carries `noindex`, but it is not private. Do not put grades, class lists, answer keys, or student work on it.

## Updating the site

- **Add a slide deck:** in `index.html`, find the module row and replace `<span class="open soft">Slides soon</span>` with a link to the deck.
- **Post a notice:** copy the `<aside class="notice">` block near the top and change its text.
