# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.

## VA (Volcano Agents) Framework

`volcano-agents/` contains a proprietary AI agent framework — a Portuguese-language adaptation of BMAD-METHOD. It is an npm-publishable package with a CLI installer.

### Installation (CLI)

```bash
npx volcano-agents install          # Interactive install
npx volcano-agents install --full   # Non-interactive, all defaults
npx volcano-agents status           # Check install status
npx volcano-agents list             # List agents and skills
npx volcano-agents uninstall        # Remove from project
```

### CLI Source

- `package.json` — npm package config with `bin` pointing to `tools/installer/va-cli.js`
- `tools/installer/va-cli.js` — CLI entry point (commander-based)
- `tools/installer/commands/` — install, uninstall, status, list commands
- `tools/installer/core/installer.js` — Core installer logic (copy skills, create configs, generate IDE stubs)

### Supported IDEs

Claude Code, Cursor, VS Code (Copilot), Augment Code, Kiro, Trae

### Structure

- `src/core-skills/` — 11 core skills usable in any phase (help, brainstorming, party-mode, distillator, reviews, etc.)
- `src/vam-skills/1-analise/` — Phase 1: Analysis (analyst agent, tech writer, product brief, PRFAQ, project docs)
- `src/vam-skills/2-planejamento/` — Phase 2: Planning (PM agent, UX designer, PRD create/validate/edit, UX design)
- `src/vam-skills/3-solucao/` — Phase 3: Solution (architect agent, architecture, epics/stories, readiness check)
- `src/vam-skills/4-implementacao/` — Phase 4: Implementation (SM, dev, QA, flash-dev agents, sprint planning, story creation, code review, retrospective, E2E tests)
- `templates/` — Config templates and manifesto-agentes.csv
- `docs/` — Quick-start and customization guides

### Key Conventions

- Command prefix: `//VA-` (e.g., `//VA-ajuda`, `//VA-agente-analista`)
- Config path: `{project-root}/_va/vam/config.yaml`
- Output folder: `_va-output/`
- All content in Brazilian Portuguese
- 9 agent personas: Maria, Joao, Vicente, Roberto, Amanda, Queiroz, Patricia, Sandra, Bruno
- Step files ("passos"): va-criar-prd (5 steps in passos-c/), va-criar-arquitetura (5 steps in passos/), va-dev-rapido (4 steps in passos/)
- Checklists: checklist-validacao-prd.md, checklist-arquitetura.md in respective dados/ dirs
