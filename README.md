# CubeAI Solutions — website

Built on the free **Simple Light** template by [Cruip](https://cruip.com/)
([source](https://github.com/cruip/tailwind-landing-page-template), GPL-3.0),
customized with CubeAI branding and content from www.cubeaisolutions.com.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, services hub, industries & stats, products, ARIVU LLM, process, why CubeAI, blog, CTA |
| `/about` | Mission & vision, hall of excellence, team, culture |
| `/services` | All seven services; `/services/[slug]` has the full page for each |
| `/products` | All products; `/products/[slug]` has the full page for each of the 8 |
| `/industries/[slug]` | Manufacturing, finance, healthcare, telecom, HR, automation |
| `/solutions/[slug]` | AI solutions and enterprise software guides |
| `/arivu-llm` | ARIVU Tamil LLM: voice-agent demo, capabilities, impact, process |
| `/foundation-models` | CubeAI foundation-model programme |
| `/opportunities` | Overview of internships, open roles and webinars |
| `/internships`, `/careers`, `/webinars` | Full lists with apply links |
| `/insights` | Filterable article list; `/insights/[slug]` renders each article |
| `/contact` | Contact form, details, Google Map |

## New UI (`/v2`)

A second design lives under `/v2` (for example `/v2`, `/v2/services`, `/v2/arivu-llm`). It covers every page of
the site and leaves the original UI untouched.

- Code: `app/v2/` (pages and layout), `components/v2/` (header, footer, splash, sections), `lib/v2.ts` (link helper).
- Look: warm cream and near-black text, Newsreader serif headings, Onest body text, grey "studio" panels.
  The colours are scoped to the `.ui2` wrapper in `app/v2/v2.css`, so they do not affect the original pages.
- Splash screen: GENKUB waves hello every time a page is loaded or refreshed (not when moving between pages), then the page appears.
  It is skipped for visitors who prefer reduced motion. Add `?nosplash` to skip it, or `?splash=hold` to keep it open.
- Home hero: NEXBOT follows the cursor. A still image shows while the 3D scene loads, or if WebGL is unavailable.
- 3D robots are rendered with three.js (no Spline runtime, so no badge). Files are in `public/robots/`:
  compressed glTF models (`nexbot.glb`, `genkub.glb`), matcap textures, NEXBOT's LED-face video and still posters.
  The renderer, materials, animation loops and cursor-follow live in `components/v2/robot/engine.ts`;
  `components/v2/robot-3d.tsx` lazy-loads it, pauses it off-screen and falls back to the poster without WebGL.
- The robots are adapted from two CC BY 4.0 Spline community files, and the footer credits their authors:
  [NEXBOT](https://community.spline.design/file/615b9422-9985-43f6-8593-d7d7bc3b0be1) by aximoris and
  [GENKUB](https://community.spline.design/file/8cfb6748-f3dd-44dd-89fb-f46c7ab4186e) by kubrakgv.
  Their geometry and motion were converted to glTF and the materials rebuilt in three.js. Keep the credits.

## Where content lives

- `lib/site.ts` — contact details, services, products, industries, roles, internships, webinars.
- `content/articles.json` — article text (markdown bodies), rendered at build time.
- `content/pages.json` — service, product, industry and solution pages (markdown), keyed by route.
- `lib/arivu-demo.ts` — transcripts shown in the ARIVU demo.
- `public/img/` — images from the CubeAI site, resized to WebP.

## Motion

`components/parallax.tsx` moves decorative layers at different speeds while scrolling.
It is switched off for visitors who set "reduce motion" in their OS.

## Run

```bash
npm install
npm run dev
```

## Before going live

- Client names in `components/hero-home.tsx` are **placeholders** — replace them with real clients.
- The ARIVU console in the hero is an illustrative example, not live model output.
- The contact form has no backend yet: it opens the visitor's email app with the message
  filled in. Connect it to a form service or API in `components/contact-form.tsx`.
- Webinar dates (June/July 2025) and speaker names are copied from the live site; update them.
- The footer Privacy Policy link points to www.cubeaisolutions.com; that page did not load when
  this site was built, and Terms of Service returned 404, so neither was copied here.
- The ARIVU demo shows only the Cart Recovery transcript; the other agents' transcripts could not
  be captured from the live page. Add them to `lib/arivu-demo.ts`.
