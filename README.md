<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=170&section=header&text=Portfolio%20%E2%80%94%20Nagendra%20A.S.&fontSize=42&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Skills%2C%20work%20and%20story%2C%20managed%20from%20a%20CMS&descAlignY=60&descSize=15" width="100%" alt="Portfolio — Nagendra A.S."/>

[![Live](https://img.shields.io/badge/Live-nagendraas.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://nagendraas.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?style=for-the-badge&logo=sanity&logoColor=white)](https://www.sanity.io/)

</div>

My personal portfolio website, live at **[nagendraas.vercel.app](https://nagendraas.vercel.app)**.

Built with Next.js and Sanity CMS, so all content — projects, skills, about, site settings — is managed from an embedded Sanity Studio instead of being hardcoded. The home page features a scroll-driven wave canvas animation and a particle cursor effect.

## 🛠️ Tech stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **CMS:** Sanity (embedded Studio at `/studio`, GROQ queries, ISR with 60s revalidation)
- **Animation:** Motion + custom canvas effects (wave frame sequence, particle cursor)
- **Styling:** Hand-written CSS (no framework)
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## 🗺️ Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, about, featured work, skills, contact |
| `/about` | About me |
| `/work` | Project list |
| `/contact` | Contact form (messages are saved to Sanity + push-notified) |
| `/studio` | Sanity Studio (CMS login required) |

<details>
<summary><b>🧩 Content model — content lives in Sanity, not in code</b></summary>

<br/>

- **Site Settings** (singleton) — name, hero text, links, contact details
- **About Me** (singleton) — photo, bio, education, focus
- **Project** (collection) — title, type, status, year, screenshot, description, tags, links, impact stats
- **Skill Category** (collection) — ordered categories with skill lists
- **Contact Message** — submissions from the contact form

If Sanity returns no content, the site falls back to built-in default data so it never renders empty.

</details>

<details>
<summary><b>📂 Project structure</b></summary>

<br/>

```
app/            Routes: home, about, work, contact, api/contact, studio
components/     PortfolioClient (home + canvas effects), WorkClient,
                AboutClient, ContactClient, Dock, Loader, ScrollReveal
sanity/         Client, GROQ queries, and schemas
                (siteSettings, about, project, skillCategory, contactMessage)
public/         Static assets, including the wave animation frames
```

</details>

<details>
<summary><b>▶️ Running locally</b></summary>

<br/>

```bash
npm install
npm run dev
```

Environment variables (`.env.local`, never committed):

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
NEXT_PUBLIC_NTFY_TOPIC=
```

</details>

<details>
<summary><b>📝 Notes</b></summary>

<br/>

- Security headers (CSP, frame denial, nosniff) are set in `next.config.ts`.
- The wave animation uses a sequence of JPG frames in `public/waves/`, which makes the repository large — compressing that sequence is a known future optimisation.
- Dependencies are kept current with Dependabot (weekly).

</details>

## 🤝 Connect

[![Portfolio](https://img.shields.io/badge/Portfolio-nagendraas.vercel.app-0f2027?style=for-the-badge&logo=vercel&logoColor=white)](https://nagendraas.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Nagendraas612-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Nagendraas612)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nagendraas612-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/nagendraas612)
[![Email](https://img.shields.io/badge/Email-nagendraas.engineer%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nagendraas.engineer@gmail.com)
