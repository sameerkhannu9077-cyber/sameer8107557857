# Project memory

## Product intent & audience

- TEAMLO AI: corporate website for an AI technology company; mission is building intelligent AI agents and automation solutions.
- Audience: potential clients, partners, and reviewers (including Google OAuth verification reviewers).
- Required pages: Home, About Us, Products & Services, Contact, Privacy Policy, Terms of Service, plus a 404.
- Trust/compliance goals: SEO-friendly, fast-loading, no fabricated claims (no invented addresses, certifications, registrations, testimonials, or unsupported claims).

## Brand personality & voice

- Clean, modern, professional, premium SaaS tone; trustworthy and factual, avoiding hype or unverifiable claims.

## Visual design & UX direction

- White background with subtle blue-to-violet accent gradients.
- Professional typography; simple navigation with mobile menu; elegant scroll-reveal animations that respect `prefers-reduced-motion` and never hide content if animations don't fire.
- Fully responsive, mobile-first layouts.
- Contact page uses mailto links (email + copy button) rather than a fake form backend.

## Decisions, constraints & rationale

- Real routes via react-router-dom with scroll restoration; per-page titles/descriptions for SEO.
- Static `public/` assets: `robots.txt`, `sitemap.xml`, hosting redirects for SPA routing.
- Footer on every page links to Privacy Policy and Terms.
- Privacy Policy includes a dedicated "Google user data" section with Limited Use disclosure, deletion instructions, and a no-selling commitment — to support Google OAuth verification.
- Support email used on Contact page, footer, Privacy Policy, and Terms.
- No packages beyond the template defaults (Tailwind, lucide-react, react-router-dom as needed); `@/` path alias for imports.

## Open questions & assumptions

- Placeholder domain `teamlo-ai.com` used in sitemap/SEO tags — real domain pending from user.
- User must review the Privacy Policy's data-practices statements (especially the Google user data section) to confirm they match actual operations before submitting for verification, and verify the domain in Google Search Console.