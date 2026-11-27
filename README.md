# Akshit Bedi — Developer Portfolio

Minimal editorial portfolio for **Akshit Bedi** (SDE & AI/ML Engineer), built around architectural case studies, technical writing, and live developer telemetry. Designed with a uniform grid system, strict TypeScript data modeling, and verified project evidence.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Motion & Icons:** Framer Motion (`prefers-reduced-motion` aware), Lucide React
- **Validation & Email:** Zod, Resend
- **Analytics & Hosting:** Vercel Analytics, Vercel

## Key Features

- **Core Routes:** Landing overview (`/`), full project archive (`/projects`), deep technical case studies (`/projects/[slug]`), technical writing index (`/writing`), individual engineering articles (`/writing/[slug]`), and resume preview/download (`/resume`).
- **Live Integrations (ISR):** Server Components fetching public repositories via the GitHub REST API and rolling 12-month LeetCode submission activity via GraphQL (`revalidate: 3600`) with `<Suspense>` skeletons and graceful fallback states.
- **Interactive CLI Modal:** Accessible native `<dialog>` developer terminal (`Cmd/Ctrl+K`, `` ` ``, or floating trigger) with mobile command chips (`help`, `about`, `projects`, `skills`, `dsa`, `resume`, `contact`, `clear`).
- **Contact & SEO:** Zod-validated `/api/contact` endpoint wired for Resend email delivery, one-click email copy, `sitemap.xml`, `robots.txt`, and Open Graph / Twitter metadata.

## Project Structure

```text
├── public/
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── projects/
│   │   │   ├── [slug]/page.tsx
│   │   │   └── page.tsx
│   │   ├── resume/page.tsx
│   │   ├── writing/
│   │   │   ├── [slug]/page.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ArchitectureDiagram.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── ContactSection.tsx
│   │   ├── DeveloperTerminal.tsx
│   │   ├── GitHubActivity.tsx
│   │   ├── LeetCodeHeatmap.tsx
│   │   ├── MotionProvider.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SiteFooter.tsx
│   │   └── SiteHeader.tsx
│   └── data/
│       ├── portfolio.ts
│       └── writing.ts
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build and verify for production:

```bash
npm run build
```

## Environment Variables

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key for sending contact form submissions through Resend. |
| `CONTACT_TO_EMAIL` | Destination email address receiving messages from `/api/contact`. |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL used for Open Graph tags, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification token injected into root metadata. |
