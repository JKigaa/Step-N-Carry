# Project memory

## Product intent & audience

- **SkillBridge**, an online course platform in Kenya (prices in KES): public marketing site + course catalogue + auth + role-based dashboards (student, trainer, admin), plus a public opportunities board and certificate verification.
- All 8 roadmap stages are implemented and wired end to end; the product is considered feature-complete pending user testing.
- User wants live payment processing for paid courses (M-Pesa or credit cards) — currently requested, not yet implemented.

## Brand personality & voice

- Navy, teal, and gold palette with Inter font and a custom bridge logo (lucide-react), applied consistently across every page including dashboards.

## Visual design & UX direction

- Public site: homepage, about, catalogue (search + filters), course details, pricing, testimonials, contact, FAQ, privacy, terms.
- Dashboards: role-based, enforced server-side; student portal (courses, learning player, quizzes, certificates, payment history), trainer portal (content editor, student lists, grading queue), admin portal (stats, people/course/enrolment management, payment verification, certificate revocation, opportunity CRUD, announcements, settings).
- Public opportunities board with search/type filters; public certificate verification page by certificate number.
- Stack baseline: Vite + React, JSX, Tailwind, shadcn/ui, lucide-react (per `.bolt/prompt`); polished, production-quality, non-cookie-cutter designs.

## Decisions, constraints & rationale

- Course content (12 published courses, 3 free, 10 categories) and trainer profiles live in the **database**, not hardcoded.
- Quiz grading happens on the server; correct answers are never sent to the browser.
- Certificates auto-issue on completion of all lessons + passing quizzes; revocable by admins.
- Trainer access granted by promoting a person from the admin Trainers page (no direct trainer signup).
- Payments are currently recorded and admin-verified only. **Live payments plan (pending Stripe secret key from user):** use Stripe checkout for cards (supports KES); on success auto-enrol the student; admin payments page will then show real transactions. M-Pesa specifically requires either Stripe's Kenyan mobile money support or a separate Safaricom Daraja account — Daraja can be added later as a second method if the user provides Safaricom developer credentials.
- Email sending deferred until an email service is connected; forms confirm on screen only.
- Old shoe store code archived in `archive/`; earlier Tailwind config colors-block collision was merged; build is green.

## Open questions & assumptions

- Live payments blocked on user supplying a Stripe secret key; choice between Stripe mobile money vs. M-Pesa Daraja unresolved.
- Suggested user test path (student account → free course enrol → lesson + quiz → certificate → verify) given but visual pass unconfirmed.
- Outgoing email still blocked on external email service credentials.
- Assumption: roadmap stages and KES pricing were briefed by the user; archive folder may be revisited if relevant.