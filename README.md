# MD. Masud Rana — Portfolio

A responsive personal portfolio built with Next.js App Router, React, TypeScript and plain CSS. It includes a profile, DCMS and other project summaries, professional experience, skills, a downloadable CV and contact links.

## Run locally

Install Node.js 20.9 or later (Node.js 22 LTS is recommended). Open the project folder in VS Code and use its terminal:

```bash
npm ci
npm run dev
```

Visit http://localhost:3000.

If your local npm version cannot use the lock file, run `npm install` instead.

## Production

```bash
npm run typecheck
npm run build
npm start
```

The production server runs at http://localhost:3000. You can also import this project into Vercel after pushing the source to your own GitHub repository. There are no API keys or environment variables required. Optionally set NEXT_PUBLIC_SITE_URL to your deployed domain (for example, https://your-domain.com) to enable the correct social preview image URL.

## Customize content

- `lib/profile.ts` — personal details, projects, experience and technical skills.
- `app/page.tsx` — portfolio sections.
- `lib/hrm-case-study.ts` and `app/work/hrm-payroll/` — detailed HRM & Payroll case study page.
- `lib/dcms-case-study.ts` and `app/work/dcms/` — detailed Digital Case Management System case study page.
- `app/globals.css` — typography, colors, cards and responsive layout.
- `public/portrait.png` — original CV profile photo.
- `public/Masud-Rana-CV.pdf` — downloadable resume; replace when your resume changes.
- `app/layout.tsx` — page title, SEO metadata and social preview.
- `components/Header.tsx` — responsive navigation.
- `components/CopyEmail.tsx` — copy-email button.

Animations are plain CSS (see the Motion section of `app/globals.css`). Scroll effects run in browsers that support scroll-driven animations; elsewhere, and for visitors who prefer reduced motion, the content simply appears. Contact buttons open your email client or link to GitHub/LinkedIn. No contact backend is required or included.

Before deploying publicly, verify the dates and project contributions, and review the resume for any personal phone number or residential address that you do not want to disclose publicly. The resume currently includes the contact details from the supplied CV.

## Structure

```
app/              Next.js App Router and styling
components/       Interactive client components
lib/              Portfolio content
public/           Portrait, fonts and resume
```

Inter is included under its SIL Open Font License in public/fonts/OFL.txt. The heading font, Archivo, is downloaded from Google Fonts by `next/font` at build time and then served from this site, so the first build needs an internet connection.
