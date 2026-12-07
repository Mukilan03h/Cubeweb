# CubeAI Solutions — website

Built on the free **Simple Light** template by [Cruip](https://cruip.com/)
([source](https://github.com/cruip/tailwind-landing-page-template), GPL-3.0),
customized with CubeAI branding and content from www.cubeaisolutions.com.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, services hub, industries & stats, products, ARIVU LLM, process, why CubeAI, blog, CTA |
| `/about` | Mission & vision, hall of excellence, team, culture |
| `/services` | All seven services with key features |
| `/opportunities` | Internships, open roles, webinars, upcoming programs |
| `/insights` | Filterable article list; `/insights/[slug]` renders each article |
| `/contact` | Contact form, details, Google Map |

## Where content lives

- `lib/site.ts` — contact details, services, products, industries, roles, internships, webinars.
- `content/articles.json` — article text (markdown bodies), rendered at build time.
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
- Article and footer "Legal" links point to the pages on www.cubeaisolutions.com.
