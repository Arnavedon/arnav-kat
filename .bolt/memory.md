# Project memory

## Product intent & audience

- SkillBridge AI: AI-powered career/skill platform. Features: landing page, dashboard, skill analyzer, learning roadmap generation, portfolio builder (project add/edit/delete, live preview, HTML export), Settings page, 404 page.
- AI features (analysis, roadmap generation) run in clearly-labeled demo mode; real persistence is in-browser.
- Project has been declared "complete" by the user; future work is likely enhancements or backend integration.

## Brand personality & voice

- User uses casual "bro" register; product copy itself is polished and production-quality.
- Friendly, helpful tone in UI (e.g., friendly 404 page with navigation buttons).

## Visual design & UX direction

- React + Tailwind, lucide-react icons, `@/` path alias (per global instructions); distinctive, non-cookie-cutter aesthetic.
- UX patterns established: confirmation dialogs before destructive/regenerative actions (e.g., roadmap regeneration warning that progress resets), first-visit onboarding, dynamic personalized dashboard content.
- Analyzer → Roadmap flow: "Start Learning This Skill" buttons on recommendations generate week-by-week plans and navigate directly to them.
- Roadmap regeneration supports picking skill and plan length (2–8 weeks).

## Decisions, constraints & rationale

- Entire app consolidated into a single `src/App.tsx` (~96KB) at user request; all separate component/page/hook/data files deleted. Routes, forms, and persistence all remain intact.
- Tradeoff accepted: large single file is hard to navigate; splitting back into files remains an option if requested.
- Completion pass added: Analyzer→Roadmap wiring, roadmap regeneration with progress-reset warning, Settings page (edit name, learning goal, skill level, daily study time; "Reset All Demo Data"), dynamic dashboard (real name, goal, current roadmap position), 404 page.
- Type check, linter, and production build pass after all changes.

## Open questions & assumptions

- Single-file structure was a one-off request; unclear whether future features should also go into `App.tsx` or use split files. File size may warrant splitting if navigation becomes painful.
- Next natural upgrade: connecting a real AI backend for analysis and roadmap generation (currently demo mode) — not yet requested.
- Onboarding was added for first-visit users; behavior for returning users assumed fine as-is.