# Project memory

## Product intent & audience

- SkillBridge AI: AI-powered career/skill platform. Features: landing page, dashboard, skill analyzer, learning roadmap generation, portfolio builder (project add/edit/delete, live preview, HTML export).
- Data persists in-browser (localStorage-style, saved-in-browser).

## Brand personality & voice

- Casual, friendly tone with users ("bro" register from user); product copy itself is polished and production-quality.

## Visual design & UX direction

- Built with React + Tailwind; lucide-react icons (per global instructions).
- Aesthetic aims for distinctive, non-cookie-cutter, production-worthy design (per global instructions).
- Portfolio builder includes live preview and HTML export flows.

## Decisions, constraints & rationale

- Entire app consolidated into a single `src/App.tsx` (~96KB) at user request; all separate component/page/hook/data files deleted. Routes, forms, and persistence all remain intact.
- Tradeoff accepted: large single file is hard to navigate; splitting back into files remains an option if requested.
- Type check, linter, and production build pass after consolidation.

## Open questions & assumptions

- Single-file structure was a one-off request; unclear whether future features should also go into `App.tsx` or use split files.
- File size (~96KB) may warrant splitting if navigation becomes painful.