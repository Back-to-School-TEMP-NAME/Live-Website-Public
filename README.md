# Course website

Website for our live online courses in AI and scam safety for beginners. Built with [Astro](https://astro.build).

Our brand name is **The Brave Class**, at [thebraveclass.com](https://thebraveclass.com). The name is set once in `src/data/site.js`, and the address in `astro.config.mjs`.

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/index.astro` |
| Courses | `src/pages/courses.astro` |
| About & values | `src/pages/about.astro` |
| Free class sign-up | `src/pages/free-class.astro` |
| FAQ | `src/pages/faq.astro` |

Most text (courses, values, FAQ, disclaimer) lives in `src/data/site.js`.

## Adding photos

1. Put the photo in `public/images/`, e.g. `public/images/johann.jpg` (JPG, at least 600×600 px for founders, 1200 px wide for the big homepage photo).
2. Open `src/data/site.js` and write the path, e.g. `photo: '/images/johann.jpg'`, plus the bio for that founder.
3. Until a photo is set, the site shows a dashed placeholder box.

Use real photos of us and our classes only, no stock photos of strangers.

## How to make a change

1. Start from the latest `main`.
2. Make a new branch, e.g. `johann/home-page-photos`.
3. Make your changes. With Claude Code, just describe what you want; it follows `CLAUDE.md`.
4. Check the site still builds: `npm run build`.
5. Open a pull request on GitHub. Another founder reviews it and clicks **Merge**.

## Run it on your own computer (optional)

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321 in your browser.

## Putting the site online (Netlify)

The site is hosted on [Netlify](https://www.netlify.com). The build settings are in `netlify.toml`, so Netlify needs no extra setup.

1. Sign up at netlify.com with GitHub.
2. Choose **Add new project → Import an existing project → GitHub**, and pick `Live-Website-Public`. If the organisation isn't listed, click **Configure the Netlify app on GitHub** and give it access to Back-to-School-TEMP-NAME.
3. Netlify reads `netlify.toml` and fills in the build settings. Click **Deploy**.
4. Every pull request then gets its own preview link, so the other founder can see the change before merging. Merging to `main` updates the live site.
   If a brand-new pull request's preview fails within seconds and the Netlify log says `git ref pull/…/head does not exist`, Netlify was too quick for GitHub. Open the failed deploy in Netlify and retry it.
   For the same reason, a preview can say "ready" but show the version before your last change. If a change is missing after a refresh, retry the latest deploy in Netlify.
5. Our domain, thebraveclass.com, is added in Netlify under **Domain management**.

## Still to do

- [x] Add real founder photos and intros
- [ ] Add the big homepage photo of one of us teaching (see "Adding photos")
- [x] Connect the sign-up form to MailerLite (its address is at the top of `src/pages/free-class.astro`)
- [x] Fill in the "To confirm" parts of the privacy policy (`src/pages/privacy.astro`)
- [ ] Add the final refund policy
- [x] Connect Netlify (see "Putting the site online") and add our own domain
- [ ] Set the dates for the free taster classes
