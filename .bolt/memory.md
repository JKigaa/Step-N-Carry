# Project memory

## Product intent & audience

- **SkillBridge**, an online course platform in Kenya (prices in KES): public marketing site + course catalogue + auth + role-based dashboards (student, trainer, admin), plus a public opportunities board and certificate verification.
- All 8 roadmap stages are implemented and wired end to end; the product is considered feature-complete pending user testing.

## Brand personality & voice

- Navy, teal, and gold palette with Inter font and a custom bridge logo (lucide-react), applied consistently across every page including dashboards.

## Visual design & UX direction

- Public site: homepage, about, catalogue (search + filters by category/level/price/duration/language), course details, pricing, testimonials, contact, FAQ, privacy, terms.
- Dashboards: role-based, enforced server-side; students land on their portal, trainers on theirs, admins on admin.
- Student portal: my courses, learning player (video/reading lessons) with progress tracking, quizzes, results, certificates, payment history.
- Trainer portal: course overview, content editor (modules/lessons/assessments), student lists, assignment grading queue with scores and feedback.
- Admin portal: stats, people management, course creation/publishing, enrolment control, payment verification with revenue totals, certificate revocation, opportunity CRUD, announcements, settings.
- Public opportunities board with search/type filters, linked from the main nav; public certificate verification page by certificate number.
- Stack baseline: Vite + React, JSX, Tailwind, shadcn/ui, lucide-react (per `.bolt/prompt`); polished, production-quality, non-cookie-cutter designs.

## Decisions, constraints & rationale

- Course content (12 published courses, 3 free, 10 categories) and trainer profiles live in the **database**, not hardcoded.
- Quiz grading happens on the server; correct answers are never sent to the browser.
- Certificates auto-issue when a student completes all lessons and passes all quizzes; can be revoked by admins.
- Trainer access granted by promoting a person from the admin Trainers page (no direct trainer signup).
- Payments are recorded and admin-verified only — real M-Pesa/card processing needs provider credentials first.
- Email sending deferred until an email service is connected; forms confirm on screen only.
- Old shoe store code archived in `archive/` for reference; a Tailwind config colors-block collision was merged earlier and build is green.

## Open questions & assumptions

- User has been given a suggested test path (student account → enrol in free course → lesson + quiz → certificate → verify number) but hasn't confirmed the visual pass yet.
- Real payments and outgoing email both blocked on external credentials the user must supply.
- Assumption: roadmap stages and KES pricing were briefed by the user; archive folder may be revisited if relevant.