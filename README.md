# A&N Establishments — Aesthetic Nirvana

Website for A&N Establishments, a Chennai construction company. It covers apartments, individual houses, villas and commercial buildings, from planning to completion.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger and Lenis.

## Colours

The site is monochrome: charcoal black, greys and whites only, set once in the `@theme` block of `app/globals.css`. `accent` (#777775) is the grey for small details (section labels and numbers, thin rules, hover dashes and underlines, the active step in Our Process, the "Nirvana" brand tag) and `accent-deep` (#4f4f4e) its darker version for small text on the light grey sections. Large headline accents use `mute` (#777775, on dark) and `mute-deep` (#4f4f4e, on light grey). To add a third colour later, set `accent` and `accent-deep` to it. `ivory` is the off-white used for text on dark (#f5f5f4); light sections use the grey `paper` (#d9d9d7) and `paper-deep` (#cfcfcd). Form errors stay a muted red so they can still be noticed. The one colour besides the greys is a soft gold (`gold` #c9a961, `gold-deep` #8a6d2f on light grey). The logo (icon and wordmark) in the navigation and footer uses the metallic `.brand-gold` gradient at the end of `app/globals.css`. Gold is otherwise kept to a few hairline details: the scroll-progress line, the nav underline, the hero eyebrow rule and scroll cue, the active line in Our Process, and the "Nirvana" in the brand tag.

Every photo goes through one grade, `--photo-grade` at the top of `app/globals.css`: colour is toned down (`saturate(0.5)`) so photos sit with the grey palette without turning black and white. Lower the number for greyer photos, raise it towards 1 for full colour. SVG files and the hero building (only lightly toned down, `saturate(0.6)` in the `.hero-building` rule) are left out of it, and a filter class on an individual image overrides the grade.

## Run it

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
```

> The folder name contains `&`, which breaks Windows npm shims. The scripts in `package.json` call `node node_modules/...` directly, so always use `npm run …` and not `npx next …`.

## Where to edit content

**Everything lives in `content/site.ts`**: contact details, services, projects, process stages, principles, budget options and every image.

| What | Where |
| --- | --- |
| Phone, email, address, WhatsApp number | `company` |
| Services (**keep the order**: Apartments → Individual Houses → Villas → Commercial Buildings) | `services` |
| Projects | `projects` (all are **sample placeholders** marked `sample: true`) |
| Hero building (cut-out) | `hero.building` |
| Photography | `images` |

### Replacing sample projects
Edit each entry in `projects`. Set `sample: false` (or remove it) and fill in the name, location, status, specs, scope and gallery. The "Sample project" badges go away automatically. Once every sample is replaced, delete the sample-content note in `components/Portfolio.tsx`.

### Using your own photography
Put files in `public/projects/…` and point `src` at them, e.g. `{ src: "/projects/velachery-01.jpg", alt: "…" }`. Next.js serves them optimised as AVIF/WebP at the right size for each screen. Every image is served at quality 90 (`images.qualities: [90]` in `next.config.ts`), and stock photos are fetched at 3840 px, so use originals at least 3000 px wide. If you change a layout, keep each image's `sizes` at least as wide as the image is drawn, including any crop, zoom or parallax. The current pictures are free-licence Unsplash photos, used only to demonstrate the layout.

**Freepik images.** `buildFrame`, `buildSlabs`, `buildScaffold`, `detailSteps`, `detailLight`, `detailCurve` and `detailShadow` are free AI-generated renders from Freepik’s *Neo-brutalism inspired building* series, stored in `public/freepik/`. The free licence requires the credit link in the footer bar. The files there are the 740 px previews; for sharp results on large screens, sign in to a free Freepik account, download the originals (series “Neo-brutalism inspired building” on freepik.com) and replace the matching `concrete-*.webp` files (any format works if you update the paths in `content/site.ts`).

### Hero
The hero is charcoal black. On desktop, the two-line headline, a short quote under it and the two buttons sit on the left (edit the wording in `hero.headline` and `hero.quote` in `content/site.ts`); "What we build" (the four services, in order) sits on the right; and the whole building (never cropped) rises from the bottom edge between them, over a faint drafting grid. The city sits beside the small label above the headline, and a scroll cue sits in the bottom-right corner. On phones the copy stacks above the building. The page's `<h1>` is the headline, with the company name and "Aesthetic Nirvana" included for screen readers and search engines.

The "Aesthetic Nirvana" line no longer appears in the hero. It appears as a small tag (`BrandTag` in `components/motion.tsx`) beside the section labels of "Who we are" and "Project enquiry", and in the footer and logo.

The building is a transparent cut-out at `public/hero/campus.webp`, set in `content/site.ts` as `hero.building`. To change it, add a new transparent WebP/PNG under a **new file name** (Next.js caches optimised images by URL), update `hero.building`, and set the new image's pixel size in the `width`/`height` props in `components/Hero.tsx`.

### Fly-through ("between the buildings, into the building")
`components/FlyThrough.tsx` is a scroll-driven camera move. It starts on a street of framed building photos with a centre building between them. As you scroll, the side buildings part (near ones faster than far ones), the centre building opens out to fill the screen, and the camera drives in to the interior. The photos come from `images` in `content/site.ts`: the side panels use the `PANELS` list at the top of the component (residential photos, each in its own calm colour under one soft grade, laid out symmetrically), the centre building is `images.aptAvenue` and the interior is `images.interiorLiving`. These are loaded at full resolution (3840 px, quality 90) so they stay sharp on large and high-density screens. With reduced motion, only the interior and its caption are shown.

## Project enquiry form

The form posts to `app/api/enquiry/route.ts`. The route validates the data on the server, has a honeypot field and a basic rate limit, and then delivers through **every provider you have configured**:

1. **Resend**: `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` (from a verified domain)
2. **SMTP**: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (for Gmail, use an App Password)
3. **Webhook**: `ENQUIRY_WEBHOOK_URL` (Google Apps Script, Zapier, Make, a CRM…)

Copy `.env.example` to `.env.local` and fill in one of them. Enquiries go to `ENQUIRY_TO_EMAIL` (default: the company Gmail).

If no provider is configured, the API returns `503`. The visitor is told plainly that online enquiries aren't connected yet and is shown phone, email and WhatsApp links. The form never shows a fake success message.

## Structure

```
app/            layout (fonts, SEO metadata, JSON-LD), page, API route, robots, sitemap
components/     one file per section + shared motion primitives (motion.tsx)
content/        site.ts, the single source of truth for content
lib/            gsap setup, smooth-scroll helpers, enquiry validation
public/brand/   logo SVGs extracted from the official visiting card (mark, wordmark, full)
```

## Hover & scroll effects
`components/Effects.tsx` adds site-wide effects. Opt an element in with a data attribute:

| Attribute | Effect |
| --- | --- |
| *(every `.btn`)* or `data-magnetic` | Drifts towards the pointer; the arrow nudges forward |
| `data-tilt` | Gentle 3D tilt with a soft light that follows the pointer (used on project cards) |
| `data-stagger` | Its children fade up one after another as it scrolls into view |
| `data-drift="0.18"` | Moves against the scroll by that fraction, for depth (used on the big outline numbers) |

**Mouse-wheel paging** (in `components/SmoothScroll.tsx`): one flick of the mouse wheel (or one trackpad swipe) moves one step. A section that fits the screen is one step, so the flick goes straight to the next section. Taller sections, including the scroll-driven fly-through, process and details, are paged through about a screen at a time, so no content is skipped and their animations play step by step. Touch, keyboard and the scrollbar keep normal scrolling, with a gentle snap: stopping within half a screen of a section's start (`SNAP_RANGE`) glides to it. The project dialog and the mobile menu keep their own scrolling.

A thin grey line at the top of the window shows scroll progress. CSS classes `hover-list` (lists) and `hover-slide` (text links) add a grey dash and underline on hover. Every image using `RevealImage` zooms slowly on hover. Pointer effects only run with a mouse or trackpad; with reduced motion, all of these are off.

## Accessibility & motion
- Semantic landmarks, a skip link, labelled forms with inline errors, a focus-trapped project dialog, and keyboard control (Esc, arrow keys).
- `prefers-reduced-motion` turns off smooth scrolling, scroll scrubbing, reveals and the custom cursor. The process section then shows all stages statically.
- The custom cursor appears only with fine pointers on screens ≥ 1024 px. The native cursor always stays visible.
