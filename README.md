# Abderrahmane El Fajri — Portfolio

A production-focused portfolio positioning Abderrahmane as a **Full-Stack Web Developer & Digital Growth Specialist**. The site connects two capabilities: building professional digital experiences and growing them through social media strategy, Meta Ads and efficient Canva content production.

The implementation deliberately avoids testimonials, metrics, technology claims and campaign results that cannot be verified. Artizan is labelled as a prototype with demonstration data, StudyCircle as an archived campaign, and the unavailable Allô Urgence Médical deployment is not linked.

## Pages and features

- Editorial, responsive homepage with Build / Grow positioning
- Filterable work index and five statically generated case-study routes
- Services & Expertise, About, Contact, Privacy and Terms pages
- Keyboard-accessible sticky navigation, mobile menu and skip link
- Real contact API with Zod validation, Resend delivery, honeypot and basic rate limiting
- Typed project, service, skill, social-design, certification and testimonial data
- Canonical metadata, Open Graph image, sitemap, robots, manifest and structured data
- Content Security Policy and supporting security headers
- Reduced-motion support and responsive layouts from 320px upward
- Vitest unit tests, Playwright browser tests and GitHub Actions quality checks

## Screenshots and media

Project preview assets live in `public/projects/`. The current editorial previews are code-authored interface representations and do not invent customers, activity or performance. Replace them with approved real screenshots as they become available, keeping the same filenames or updating the `image` field in `src/data/projects.ts`.

Recommended project set: desktop homepage, important internal section, mobile view and one feature close-up. Export WebP or AVIF at an appropriate display size and write specific alt text in the component/data model.

## Technology

- Next.js 16.1.6 (App Router), React 19.2.3 and TypeScript 5
- Tailwind CSS 3.4.19 plus a custom CSS design system
- Zod 4 and Resend 6 for contact delivery
- Vitest 4, Testing Library and Playwright 1.61

See `package.json` and `package-lock.json` for the exact installed dependency graph.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=Portfolio <contact@verified-domain.example>
```

Without these values, the form returns a real configuration error and directs the visitor to email; it never simulates success.

## Contact form configuration

1. Create a Resend account and verify a sending domain.
2. Create an API key and set `RESEND_API_KEY` in `.env.local` and the deployment platform.
3. Set `CONTACT_FROM_EMAIL` to an address on the verified domain.
4. Set `CONTACT_TO_EMAIL` to the inbox receiving enquiries.
5. Submit a real test message and verify reply-to behavior.

The in-memory rate limiter is suitable as a lightweight single-instance safeguard. For multi-region or high-volume production, replace it with a shared store such as Upstash Redis.

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm run check
```

Playwright needs browser binaries once per machine: `npx playwright install chromium`.

## Content architecture

```text
src/
  app/                    Routes, metadata, API and SEO endpoints
  components/             Navigation, filters, cards, forms and shared sections
  data/                   Typed portfolio content
  lib/                    Validation and utilities
public/projects/          Project previews and screenshots
tests/                    Playwright tests
```

### Add or edit a project

Add a fully populated object to `src/data/projects.ts`. Use only verified technology, contribution and results. Set `isPrototype`, `isArchived`, status and links honestly. Store optimized media in `public/projects/` and add descriptive alt text.

### Add Canva or social designs

Export approved real work to an optimized web format, place it under `public/social/`, then add an item to `src/data/social-designs.ts`. The homepage gallery stays hidden while that array is empty. Add a performance result only when it is verified and publishable.

### Publish a testimonial

Add a testimonial to `src/data/testimonials.ts` only after confirming the real first name or approved company label, role, exact quotation and permission to publish. The UI intentionally renders no testimonial section while the array is empty.

### Certifications

Add only strong, verifiable credentials to `src/data/certifications.ts`. Keep the primary About page selective.

## SEO and deployment

The canonical origin is currently `https://abderrahmane-elfajri.vercel.app`. Update it in `src/app/layout.tsx`, `src/app/sitemap.ts` and project structured data when moving to a custom domain. Deploy through Vercel, add the three environment variables, then verify `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` and the generated Open Graph image.

## Accessibility notes

The site uses semantic landmarks, keyboard navigation, focus-visible states, an Escape-aware mobile menu, field error associations, `aria-live` form feedback and reduced-motion overrides. Continue checking contrast and keyboard behavior whenever colors or components change.

## Known limitations

- No real Canva exports, approved testimonials, résumé file or verified certification list were present, so those are not displayed.
- The Allô Urgence Médical deployment remains disabled until its publishing, links, claims and privacy behavior are verified.
- GitHub profile biography must be changed by the account owner; repository code cannot edit profile settings without account authorization.
