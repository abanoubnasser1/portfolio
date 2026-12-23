<div align="center">

<a href="https://abanoubnasser.com">
  <img src=".github/assets/hero.svg" alt="Abanoub Nasser — Brand Designer" width="100%" />
</a>

<br />

<a href="https://abanoubnasser.com"><img alt="Live site" src="https://img.shields.io/badge/LIVE-abanoubnasser.com-fafafa?style=for-the-badge&labelColor=090909" /></a>
<a href="https://abanoubnasser.com/quote"><img alt="Get a quote" src="https://img.shields.io/badge/GET_A_QUOTE-→-fafafa?style=for-the-badge&labelColor=090909" /></a>
<a href="https://www.behance.net/abanoubnasser"><img alt="Behance" src="https://img.shields.io/badge/Behance-090909?style=for-the-badge&logo=behance&logoColor=white" /></a>
<a href="https://instagram.com/abanoubnasser_"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-090909?style=for-the-badge&logo=instagram&logoColor=white" /></a>

<br /><br />

<img src=".github/assets/marquee.svg" alt="Branding · Packaging · Websites · Visual Identity" width="100%" />

</div>

<br />

## ✦ About

The portfolio of **Abanoub Nasser**, a brand designer and Computer & Control Systems engineer.
I design brand identities, packaging and websites, and I build the websites myself, so the brand looks the same online as it does on the shelf.

This repository is the site itself: designed and coded by me.

<br />

## ✦ Selected work

<table>
  <tr>
    <td width="50%">
      <a href="https://abanoubnasser.com/work/AlSultanOmar-PremiumHoney">
        <img src="public/projects/honey.png" alt="Al Sultan Omar — Premium Honey" width="100%" />
      </a>
      <br /><b>Al Sultan Omar</b> · <sub>Branding · Packaging · Honey</sub>
    </td>
    <td width="50%">
      <a href="https://abanoubnasser.com/work/Q-West">
        <img src="public/projects/qwest.jpg" alt="Q West — Cafe & Roastery" width="100%" />
      </a>
      <br /><b>Q West</b> · <sub>Branding · Coffee · Packaging</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://abanoubnasser.com/work/PAS-Architects">
        <img src="public/projects/pas.jpg" alt="PAS — Architects" width="100%" />
      </a>
      <br /><b>PAS Architects</b> · <sub>Branding · Architecture</sub>
    </td>
    <td width="50%">
      <a href="https://abanoubnasser.com/work/PlanB-BurgerRestaurant">
        <img src="public/projects/planb.jpg" alt="Plan B — Burger Restaurant" width="100%" />
      </a>
      <br /><b>Plan B</b> · <sub>Branding · Burger · Restaurant</sub>
    </td>
  </tr>
</table>

<p align="center"><a href="https://abanoubnasser.com/#work"><b>See all case studies →</b></a></p>

<br />

## ✦ Services

| Package | Starting from | Timeline |
| :-- | --: | :-- |
| **Logo Design** | 5,000 EGP | 7–10 days |
| **Brand Identity** | 15,000 EGP | 2–3 weeks |
| **Brand + Website** ★ | 30,000 EGP | 4–6 weeks |
| **Packaging Design** | 4,000 EGP | per product |

Every project gets a fixed quote after a short discovery: **[abanoubnasser.com/quote](https://abanoubnasser.com/quote)**

<br />

## ✦ How a quote request works

<img src=".github/assets/quote-flow.svg" alt="Pick a package → answer questions → review summary → send on WhatsApp" width="100%" />

The questions change with the selected package, answers are saved to Google Forms, and the client sends a ready-written summary on WhatsApp.

<br />

## ✦ Built with

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js_16-090909?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React_19-090909?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-090909?style=flat-square&logo=typescript&logoColor=3178C6" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_4-090909?style=flat-square&logo=tailwindcss&logoColor=38BDF8" />
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-090909?style=flat-square&logo=greensock&logoColor=88CE02" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-090909?style=flat-square&logo=framer&logoColor=white" />
  <img alt="Lenis" src="https://img.shields.io/badge/Lenis_smooth_scroll-090909?style=flat-square" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-090909?style=flat-square&logo=vercel&logoColor=white" />
</p>

- **Motion:** scroll-linked blur reveals (GSAP ScrollTrigger), page transitions (Framer Motion), smooth scrolling (Lenis), all respecting `prefers-reduced-motion`
- **Forms:** quote, brand questionnaire and contact forms post to Google Forms, no paid form service
- **SEO:** per-page metadata and canonicals, JSON-LD (`Person`, `ProfessionalService`, `BlogPosting`), sitemap and robots
- **Blog:** markdown articles with generated cover art

<br />

<details>
<summary><b>✦ Run it locally</b></summary>

<br />

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Pushing to `main` deploys to Vercel automatically.

</details>

<details>
<summary><b>✦ Where to edit content</b></summary>

<br />

| What | File |
| :-- | :-- |
| Case studies | `lib/projects.ts` |
| Blog posts | `lib/posts.ts` |
| Testimonials (hidden until real ones are added) | `lib/testimonials.ts` |
| Service cards & prices | `components/services/Services.tsx` |
| Quote questions & prices | `lib/quote.ts` |
| Brand questionnaire | `lib/questionnaire.ts` |
| Email, WhatsApp, nav & social links | `lib/site.ts` |

> Prices live in two places: `Services.tsx` and `lib/quote.ts`. Update both.

</details>

<details>
<summary><b>✦ Google Forms setup</b></summary>

<br />

1. `node scripts/build-google-form-script.ts` regenerates `scripts/google-form-setup.gs` from the question lists.
2. Paste it into [script.google.com](https://script.google.com) and run `setupForms` (questionnaire + quote) or `setupContactForm`.
3. Copy the JSON line from the execution log into `lib/googleForm.ts`.

Each form also creates a Google Sheet with the responses.

</details>

<br />

<div align="center">
  <img src=".github/assets/marquee.svg" alt="" width="100%" />
  <br /><br />
  <sub>© Abanoub Nasser. All rights reserved. Designs and case studies may not be reused without permission.</sub>
</div>
