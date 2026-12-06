# Project memory

## Product intent & audience

- Prior project was a shoe store (e-commerce); it was **not deleted** — its app files were moved into an `archive/` folder inside the project for future reference.
- Current live app is a minimal welcome screen; new project purpose, pages, and audience not yet specified.
- User prefers reversible cleanup (archive over delete).

## Brand personality & voice

- No new brand established yet; old store branding is archived, not active.

## Visual design & UX direction

- Stack baseline: Vite + React, JSX, Tailwind CSS, shadcn/ui, Lucide React icons (per `.bolt/prompt`; no extra UI/icon packages unless required).
- User expects polished, production-quality, non-cookie-cutter designs.

## Decisions, constraints & rationale

- Archived old shoe store code in `archive/` rather than deleting, so it can be revisited later.
- Kept reusable infrastructure intact: shadcn/ui component kit, styling setup, and database connection.
- Entry point replaced with a clean welcome screen; build verified to pass.
- Avoid destructive/irreversible actions without explicit confirmation (carried over from prior wipe discussion; resolved here by archiving).

## Open questions & assumptions

- What is the new project — purpose, features, pages, target users? (asked, awaiting answer)
- Assume default stack unless user specifies otherwise.
- Archive folder contents may be referenced or partially reused when the new direction is defined.