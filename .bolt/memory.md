# Project memory

## Product intent & audience

- Project is **SkillBridge**, an online course platform: public marketing website + real course catalogue + authentication, evolving into role-based dashboards (student, trainer, admin) in later roadmap stages.
- Roadmap staged: Stage 1 (public site, catalogue, auth) complete; Stage 2 (role-based dashboards) next.
- Prices display in **Kenyan Shillings**; contact form and newsletter capture currently confirm to the user but don't send real emails (email service deferred to a later stage).

## Brand personality & voice

- SkillBridge branding: navy, teal, and gold palette with Inter font and a custom bridge logo (from lucide-react), applied consistently across all pages.

## Visual design & UX direction

- Full public site built: homepage (hero, featured courses, categories, why/how, trainers, testimonials, opportunities band, newsletter), About, Course Catalogue, Course Details, Pricing & Enrolment, Testimonials, Contact, FAQ, Privacy Policy, Terms & Conditions.
- Catalogue has working search plus filters by category, level, price, duration, and language.
- Auth flows: sign up, log in, password reset; new accounts land on a sign-in confirmation page.
- Stack baseline: Vite + React, JSX, Tailwind CSS, shadcn/ui, Lucide React icons (per `.bolt/prompt`); polished, production-quality, non-cookie-cutter designs.

## Decisions, constraints & rationale

- Course content (12 published courses, 3 free, 10 categories) and 4 trainer profiles are stored in the **database**, not hardcoded.
- A Tailwind config collision (two `colors` blocks) was merged into one during Stage 1; build is green.
- Old shoe store code remains archived in `archive/` for reference; shadcn/ui kit, styling setup, and database connection kept intact.
- Email sending is deferred until the email service is configured — forms only confirm to the user for now.

## Open questions & assumptions

- User has not yet done a visual pass on the live pages (assistant cannot click through in this environment); pending user confirmation before Stage 2.
- Stage 2 scope: role-based protected dashboards for students, trainers, administrators — user hasn't yet given the go-ahead.
- Assumption: roadmap stages and KES pricing were briefed by the user earlier; archive folder contents may be revisited if relevant.