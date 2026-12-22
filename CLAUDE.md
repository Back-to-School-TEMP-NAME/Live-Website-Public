# Course website: rules for Claude

This repo is the website for a small teaching business with one brand and two live online courses for beginners: **AI for everyday life** and **Stay safe online** (scams and cybersecurity). It has two founders, Johann and Roan, who work on it together. Read this before changing anything.

## This repo is public

- Anyone can read this repo, including its full history. Never put business notes, course modules, prices that aren't live yet, personal details or secrets here.
- The founders' business notes (audience, plans, policies) are in the private repo `Back-to-School-TEMP-NAME/Course-Materials-Private`. Read its `CLAUDE.md` before writing page text, if that repo is available to you.

## Audience

- Complete beginners, many of them older adults, plus family members who book a course for someone they love.

## Tone and content

- Warm, playful and plain, like a favourite teacher. No jargon; explain any technical word in plain English.
- Enthusiastic about AI and honest about its risks. Never sell through fear: name the risk, then show the benefits.
- Values: fun and laughter, removing fear, faith, safety, honesty and transparency.
- Never invent testimonials, results, credentials, prices or founder details. Leave a clear TODO instead.
- Certificates are "certificates of completion", never "accredited".
- The disclaimer in `src/data/site.js` must stay on the website, on the booking form, and in the footer. Don't shorten its meaning.
- Never ask learners for passwords or bank details anywhere on the site.
- Only publish prices or a refund policy that the founders have given you.
- The site is in English.

## Design rules

- The look: friendly pencil-yellow colours with a red apple accent, plus a calm, professional layout, easy-to-read type and real photos of the founders.
- Fonts: Lexend for headings, Atkinson Hyperlegible for body text (made for easy reading). Don't add other fonts.
- Body text at least 19px, headings large, high contrast, one clear "Book a free class" button per screen.
- Red text on white uses `--red-text`, not `--red`, so it stays readable.
- Use real photos of the founders and their classes, never stock photos of strangers or AI-generated people. Photos go in `public/images/` and their paths in `src/data/site.js`; until then the `Photo` component shows a placeholder.
- Colours and fonts are defined once in `src/styles/global.css`; reuse the variables.
- Every page must work on a phone (400px wide) with no sideways scrolling.

## How the code is organised

- `src/data/site.js`: all shared text (brand name, courses, values, FAQ, disclaimer). Change text here first.
- `src/layouts/Base.astro`: header, navigation and footer for every page.
- `src/pages/`: one file per page (`index`, `courses`, `about`, `free-class`, `faq`).
- `src/components/`: reusable parts (`CourseCard`, `Photo`, `TrustStrip`).
- `public/images/`: photos, served as they are.

## Working together

- Never commit straight to `main`. Make a branch, then open a pull request for the other founder to review.
- Run `npm run build` before opening a pull request; it must finish without errors.
- Never commit API keys, passwords or `.env` files.
