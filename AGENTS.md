# Interactive World History (`interactive-world-history`) — Project Agent Rules

Always respond in natural Hong Kong Cantonese (`zh-HK`) unless the user switches language.

## 1. Execution-Mode Recommendation Before Large Changes or Builds
Whenever the user proposes a **large change, major feature build, multi-screen overhaul, or multi-chapter expansion** (skip trivial fixes, single-file tweaks, or pure Q&A), **proactively recommend** the best Antigravity execution mode before starting implementation, with a concise 1–2 sentence rationale:

- **Orchestrator (模型選擇器揀 `Orchestrator`)** — *Single-track deep refactor or tightly coupled feature build*:
  - Best when edits span tightly coupled shared files (CSS tokens, layout shell, navigation/modals, shared state/types) or a single end-to-end feature + visual QA + deploy where linear planning + fast execution beats parallel coordination overhead.
- **Swarm (`/swarm`)** — *Parallelizable multi-module work or sharded batch expansion*:
  - Best when work cleanly splits into **3+ independent workstreams** with non-overlapping files (e.g. adding 4–12 new country chapters in parallel, independent labs/modules, or concurrent research + authoring + QA).
  - Never call the `swarm` tool unprompted; recommend that the user invoke `/swarm`.
- **Teamwork (`/teamwork`)** — *Long-running, multi-milestone, hands-off construction*:
  - Best for multi-hour / overnight builds across multiple milestones (e.g. scaffolding a major new system end-to-end, filling out 15+ chapters + artwork + full QA + deployment) where a sentinel tracks progress via scheduled reports and restarts orchestrators automatically.
  - Recommend that the user invoke `/teamwork`.

## 2. Mandatory Preview-First Gate (Major UI / Visual / Structural Changes)
- Before editing repo code for any major layout/navigation overhaul, IA restructuring, or new visual/artwork style, automatically generate a self-contained interactive HTML preview artifact (plus sample artwork previews when introducing new visual styles) and wait for explicit user approval—unless the user explicitly opts out (e.g. "直接改唔使預覽").
- Exempt pure config/rule updates, small bug fixes, and read-only Q&A.

## 3. Core Repo & Release Guardrails
- Always run `npm run build` (`scripts/check.mjs && tsc --noEmit && vite build`) before committing or deploying; keep `APP_VERSION` (`src/engine/appUpdate.ts`) and `CACHE_NAME` (`public/sw.js`) in lockstep.
- Preserve `scripts/check.mjs` invariants: zero spoiler terms, 1-to-1 `polityId` ↔ `chapterId`, unique artwork & portrait paths on disk.
- Cloud Run deployment target: Starter Tier project `eighth-ticket-l4flp`, region `asia-southeast1`, service `interactive-world-history` (`npm prune --omit=dev` after build, before deploy; re-run `npm install` before next build).
