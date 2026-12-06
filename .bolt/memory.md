# Project memory

## Product intent & audience

- Previous project was a shoe store (e-commerce); user has requested a full wipe to start a new, unspecified project.
- Prior shoe store version may remain recoverable via Bolt's Version History; user has not yet confirmed deletion.
- New project details (purpose, pages, audience) not yet provided.

## Brand personality & voice

- No new brand established; wiped previous store branding context.

## Visual design & UX direction

- Stack context: Vite + React, JSX, Tailwind CSS, shadcn/ui, Lucide React icons — inferred baseline for the new build.
- User consistently expects polished, production-quality, non-templated designs (per `.bolt/prompt` guidance).

## Decisions, constraints & rationale

- Await explicit confirmation before deleting existing files (destructive, irreversible action).
- New project scope will be defined after workspace reset is confirmed.

## Open questions & assumptions

- Has the user confirmed deletion of the current shoe store files? (pending)
- What is the new project — its purpose, features, pages, and target users? (unanswered)
- Assume default stack (Vite/React/Tailwind/shadcn) unless user specifies otherwise.