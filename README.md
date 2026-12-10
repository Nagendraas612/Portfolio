# Portfolio — Nagendra AS

My personal portfolio website, live at **[nagendraas.vercel.app](https://nagendraas.vercel.app)**.

Built with Next.js and Sanity CMS, so all content — projects, skills, about, site settings — is managed from an embedded Sanity Studio instead of being hardcoded. The home page features a scroll-driven wave canvas animation and a particle cursor effect.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **CMS:** Sanity (embedded Studio at `/studio`, GROQ queries, ISR with 60s revalidation)
- **Animation:** Motion + custom canvas effects (wave frame sequence, particle cursor)
- **Styling:** Hand-written CSS (no framework)
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, about, featured work, skills, contact |
| `/about` | About me |
| `/work` | Project list |
| `/contact` | Contact form (messages are saved to Sanity + push-notified) |
| `/studio` | Sanity Studio (CMS login required) |

## Project Structure

```
app/            Routes: home, about, work, contact, api/contact, studio
components/     PortfolioClient (home + canvas effects), WorkClient,
                AboutClient, ContactClient, Dock, Loader, ScrollReveal
sanity/         Client, GROQ queries, and schemas
                (siteSettings, about, project, skillCategory, contactMessage)
public/         Static assets, including the wave animation frames
```

## Content Model

Content lives in Sanity, not in code:

- **Site Settings** (singleton) — name, hero text, links, contact details
- **About Me** (singleton) — photo, bio, education, focus
- **Project** (collection) — title, type, status, year, screenshot, description, tags, links, impact stats
- **Skill Category** (collection) — ordered categories with skill lists
- **Contact Message** — submissions from the contact form

If Sanity returns no content, the site falls back to built-in default data so it never renders empty.

## Running Locally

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

## Notes

- Security headers (CSP, frame denial, nosniff) are set in `next.config.ts`.
- The wave animation uses a sequence of JPG frames in `public/waves/`, which makes the repository large — compressing that sequence is a known future optimisation.
- Dependencies are kept current with Dependabot (weekly).

## Connect

- Portfolio: https://nagendraas.vercel.app
- GitHub: https://github.com/Nagendraas612
- LinkedIn: https://linkedin.com/in/nagendraas612
- Email: nagendraas.engineer@gmail.com
