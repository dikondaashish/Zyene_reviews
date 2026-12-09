# AGENTS.md — Zyene Reviews

**Read this file first.** It is the single source of truth for every AI agent (Cursor, Claude Code, Copilot, Windsurf, Antigravity, etc.) and for engineers onboarding to this repository.

For human onboarding detail, see [README.md](./README.md). For Next.js docs, use https://nextjs.org/docs (optional local mirror notes: [.agent/docs/AGENTS.md](./.agent/docs/AGENTS.md)).

### Where each IDE reads configuration

| IDE | Rules / instructions | Skills |
|-----|----------------------|--------|
| **Cursor** | [AGENTS.md](./AGENTS.md), [.cursor/rules/](.cursor/rules/) | [.agents/skills/](./.agents/skills/), [.cursor/skills/](.cursor/skills/) |
| **GitHub Copilot** | [.github/copilot-instructions.md](./.github/copilot-instructions.md) | [.agents/skills/](./.agents/skills/) |
| **Windsurf** | [.windsurf/rules/project.md](./.windsurf/rules/project.md) | [.windsurf/skills/](./.windsurf/skills/) (synced) |
| **Antigravity** | [.antigravity/rules.md](./.antigravity/rules.md) (imports this file) | [.agents/skills/](./.agents/skills/) |
| **Claude Code** | [CLAUDE.md](./CLAUDE.md), [.claude/rules/](./.claude/rules/) | [.claude/skills/](./.claude/skills/) (synced) |

After adding or updating skills under `.agents/skills/`, run **`pnpm run skills:sync`** to refresh Claude and Windsurf symlinks.

---

## 1. Project overview

**Zyene Reviews** is a multi-tenant **SaaS reputation management platform** for local businesses and agencies. Customers connect review platforms, sync and respond to reviews, run SMS/email campaigns, route negative feedback privately, track competitors, and manage billing in one product.

### Tech stack

| Layer | Technology |
|-------|------------|
| App | **Next.js 16** (App Router), **React 19**, **TypeScript** (strict) |
| UI | **Tailwind CSS 4**, **shadcn/ui** |
| Data & auth | **Supabase** (Postgres + Auth + RLS) |
| Jobs | **Inngest** |
| Billing | **Stripe** |
| Email | **Resend** |
| Cache / limits | **Upstash Redis** |
| Deploy | **Vercel** |

### Domains

| Domain | Purpose |
|--------|---------|
| **zyenereviews.com** | Marketing site, docs, auth, dashboard (`app.zyenereviews.com`) |
| **collectratings.com** | Public review capture flows (`/r/[slug]`) |

### Key route groups

| Surface | Path | Notes |
|---------|------|--------|
| Marketing | `src/app/(marketing)/` | SEO-critical; metadata + sitemap required |
| Dashboard | `src/app/(dashboard)/` | Authenticated; business-scoped via cookie |
| API | `src/app/api/` | Zod-validated inputs; server-only secrets |
| Review capture | `src/app/r/[slug]/` | collectratings.com |
| Widget | `src/app/w/[slug]/` | Embeddable carousel/badge |

Active business context: `getActiveBusinessId()` in `src/lib/auth/business-context.ts`.

---

## 2. Code standards (non-negotiable)

### File size limits

Split files before exceeding limits. `page.tsx` / route files should only export metadata, params, and a thin default export.

| File type | Max lines |
|-----------|-----------|
| Page files (`page.tsx`, `layout.tsx` in `app/`) | **100** |
| API routes (`src/app/api/**/route.ts`) | **100** |
| Components (`src/components/**`) | **150** |
| Services / lib (`src/services/**`, `src/lib/**`) | **200** |

Enforced in CI by **`pnpm check:sizes`** ([scripts/check-file-sizes.mjs](./scripts/check-file-sizes.mjs)).
It works as a ratchet: a new file must be under its limit, and the files
grandfathered in `BASELINE` may shrink but never grow. If a split puts a file
back under its limit, the guard tells you to drop it from `BASELINE`, so the
list only gets shorter. Exempt: generated `database.types.ts` and vendored
`src/components/ui/`.

Cohesive static datasets (blog posts, industry copy) are legitimately
grandfathered — splitting one array across files buys nothing. Add a `why` when
you add an entry.

### Imports & types

- Use **`@/`** path aliases only (no deep relative `../../../`).
- **TypeScript strict** — no `any`, no `@ts-ignore` without a one-line justification.
- Prefer shared types in `src/types/` over inline duplicates.

### Server vs client

- Default to **React Server Components**; add `"use client"` only for interactivity or browser APIs.
- **Pino** logger on the server only — **zero `console.log`** in client components or client hooks.
- Never expose **`STRIPE_SECRET_KEY`** or other server secrets to the client. Use `NEXT_PUBLIC_*` only for truly public values.

### Auth & database

- Use **`supabase.auth.getUser()`** — never trust **`getSession()`** alone for authorization.
- **Zod** validation on **all** API route inputs (body, query, params).
- Wrap async server logic in **try/catch**; return structured API errors, do not leak stack traces.
- **Always add RLS policies** when creating new Supabase tables. Test tenant isolation.

### API patterns

- Business-scoped data must filter by `business_id` / org context from server-side resolution.
- Stripe webhooks and cron routes: verify signatures / `CRON_SECRET` as existing routes do.

---

## 3. SEO standards (every new marketing page)

Full rules: **`.cursor/rules/seo.mdc`** (always applied). Summary:

| Requirement | Rule |
|-------------|------|
| Title | Unique, ≤ **60** characters (segment only — root layout adds `\| Zyene Reviews` via `title.template`) |
| Description | Unique, ≤ **160** characters |
| Dynamic routes | `generateMetadata()` with awaited `params` (Next.js 15+) |
| Marketing OG | `openGraph.title`, `openGraph.description`, `openGraph.images` on every marketing page |
| Twitter | `twitter.card` (+ title/description) on every marketing page |
| Headings | Exactly **one** `<h1>`; semantic `h1` → `h2` → `h3` (no skipped levels) |
| HTML | Use `<main>`, `<article>`, `<section>`, `<nav>`, `<header>`, `<footer>` |
| Images | **`next/image`** only — never `<img>`; always `alt`; `width`/`height` or `fill`; `priority` only above-the-fold |
| Links | Internal: **`next/link`**; external `target="_blank"`: `rel="noopener noreferrer"` |
| Sitemap | Add new marketing URLs to **`src/lib/seo/sitemap.ts`** |
| Robots | Do not block public marketing paths in **`src/app/robots.ts`** |
| JSON-LD | Key pages: Organization (home), Article (blog), Product/Offer (pricing), LocalBusiness (review surfaces). Use **`@/components/seo/json-ld`** helpers |

Run the **`seo`** skill before committing marketing changes (see §5).

---

## 4. Before finishing any task

After completing and verifying a feature or update, **commit and push the task's changes to GitHub by default**. The user does not need to request a push separately. Follow any explicit instruction to keep work local or uncommitted, and stage only changes belonging to the task.

GitHub CI already runs the full `typecheck` + all tests + `pnpm build`. Do **not** repeat that locally after every small change — a production webpack build takes several minutes and is the usual stall.

**Default (most tasks):**

```bash
pnpm verify:fast
pnpm exec vitest run tests/unit/<touched-file>.test.ts   # only tests for files you changed
```

**Also run locally when the change can break the app compile or CI:**

| Change | Extra check |
|--------|-------------|
| Routes, `next.config`, env, middleware, API contracts | `pnpm build` |
| Shared catalog/lib used by many tests | `pnpm test` |
| New marketing URL | `pnpm test` (sitemap coverage) |
| Human asked for a full check, or a release | `pnpm verify && pnpm build` |

**Skip unless it applies:**

| Check | When |
|-------|------|
| `npx react-doctor@latest --verbose --diff` | Component structure/hooks changed — not copy, images, or catalog data |
| `pnpm check:sizes` | Included in `verify:fast` |
| SEO skills | Touching `(marketing)/` |
| `pnpm clean` | Local `.next` is huge or typecheck/build is unusually slow |

If a check you **did** run fails, fix it before reporting done.

---

## 5. Available skills

Skills live in **`.agents/skills/<name>/SKILL.md`**. Invoke by name when the task matches.

### Priority skills (use proactively)

| Skill | When to use |
|-------|-------------|
| **on-page-seo-auditor** | Creating or editing marketing pages |
| **schema-markup-generator** | New page types or JSON-LD / rich results |
| **technical-seo-checker** | `sitemap.ts`, `robots.ts`, crawl/index/speed issues |
| **seo** | Pre-commit SEO audit (metadata, h1, images, sitemap) |
| **security-auditor** | Auth, payments, RLS, API routes, webhooks |
| **secure-saas-change-workflow** | Implementing or reviewing tenant authorization, OAuth, privileged data access, jobs, paid APIs, or security fixes; reusable audit lessons and release evidence. Read [the skill](.agents/skills/secure-saas-change-workflow/SKILL.md) and only its relevant references. |
| **react-patterns** | New React components and hooks |
| **tdd-workflow** | New features (tests first) |
| **senior-fullstack** | Architecture, refactors, cross-cutting design |
| **react-doctor** | Before every commit touching React/UI |

### SEO, content & growth

| Skill | When to use |
|-------|-------------|
| **geo-content-optimizer** | AI citation / GEO / quotable content |
| **seo-content-writer** | New SEO articles and landing copy |
| **content-quality-auditor** | EEAT / helpful content scoring |
| **content-refresher** | Updating declining or outdated pages |
| **keyword-research** | Topic discovery, clusters, content calendar |
| **competitor-analysis** | Competitive SEO / positioning |
| **content-gap-analysis** | Topics competitors cover that we do not |
| **meta-tags-optimizer** | Title/description/OG/Twitter CTR |
| **internal-linking-optimizer** | Site architecture and orphan pages |
| **backlink-analyzer** | Off-page / link profile |
| **domain-authority-auditor** | Domain trust / CITE audit |
| **entity-optimizer** | Knowledge graph / brand entity |
| **rank-tracker** | Keyword position tracking |
| **alert-manager** | SEO ranking/traffic alerts |
| **performance-reporter** | Stakeholder SEO reports |

### Engineering & quality

| Skill | When to use |
|-------|-------------|
| **security-audit** | Broader penetration / app security review |
| **tdd-workflow** | Test-driven feature development |
| **codebase-standards-auditor** | Full-repo audit: naming, structure, file size, dead code |
| **full-codebase-audit-and-micro-completion** | Full-repo audit for bugs, security, perf; safely completes small unambiguous code blocks and verifies |
| **memory-management** | Persist SEO/campaign context across sessions |

### Vercel (official)

| Skill | When to use |
|-------|-------------|
| **vercel-react-best-practices** | React/Next.js performance |
| **vercel-composition-patterns** | Compound components, fewer boolean props |
| **vercel-react-view-transitions** | Page/route view transitions |
| **vercel-optimize** | Production cost & performance on Vercel |
| **deploy-to-vercel** | Claimable preview deploy |
| **vercel-cli-with-tokens** | CLI with scoped tokens |

### Frontend & design

| Skill | When to use |
|-------|-------------|
| **apple-design** | UI/UX and accessibility reviews grounded in Apple HIG; for our web app, apply the design principles and foundations. Source: [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) |
| **impeccable** | Shape, critique, audit, polish, harden, animate UI — 23 sub-commands (`craft`, `audit`, `critique`, etc.); run `impeccable teach` once if `PRODUCT.md` / `DESIGN.md` are missing |
| **emil-design-eng** | UI polish, component design, animation choices — Emil Kowalski’s design-engineering philosophy ([emilkowal.ski](https://emilkowal.ski)) |
| **design-taste-frontend** | Marketing landings, portfolios, UI redesigns — anti-slop layout, typography, motion (Taste Skill v2) |
| **web-design-guidelines** | UI/a11y/UX review against Web Interface Guidelines |

Optional CLI: `npx impeccable detect src/` for deterministic anti-pattern scans (no API key).

Install more Taste Skill variants: `npx skills add Leonxlnx/taste-skill --skill <install-name>` (see [taste-skill README](https://github.com/Leonxlnx/taste-skill)).

### Other

| Skill | When to use |
|-------|-------------|
| **vercel-react-native-skills** | React Native / Expo (if applicable) |
| **legal-advisor** | Privacy policy, terms, compliance copy |
| **react-doctor** | Lint, a11y, bundle, architecture score |

Refresh Vercel skills: `pnpm run skills:vercel`. Cursor rules index: `.cursor/rules/awesome-cursorrules.md`.

---

## 6. What never to do

| Never | Why |
|-------|-----|
| Edit **`database.types.ts`** | Auto-generated from Supabase |
| Modify **`src/components/ui/`** shadcn primitives | Regenerate via CLI instead |
| Put secrets in **SQL migrations** | Migrations are versioned in git |
| Edit **already-applied** migrations | Create a new migration instead |
| Add **`console.log`** to client components | Use server Pino or remove before commit |
| Create files **over line limits** | Split into focused modules |
| Append **`\| Zyene Reviews`** in page titles | Root `layout.tsx` `title.template` handles it |
| Use **`getSession()`** for auth decisions | Spoofable; use `getUser()` |
| Ship **`any`** or skip Zod on API inputs | Breaks type safety and validation |
| Add Supabase tables **without RLS** | Tenant data leak risk |

---

## Quick reference

```bash
pnpm dev              # local dev
pnpm verify:fast      # typecheck + file-size guard (default after a task)
pnpm verify           # typecheck + full Vitest + file-size guard
pnpm test             # all Vitest tests
pnpm build            # production webpack build (CI / release)
pnpm clean            # delete .next and tool caches
pnpm lint             # ESLint
pnpm cursorrules:install   # refresh .cursor/rules from awesome-cursorrules
pnpm skills:vercel         # refresh Vercel agent skills
pnpm skills:sync           # symlink skills to .claude/skills & .windsurf/skills
```

**Production:** Vercel project `zyene-reviews` · **DB:** Supabase · **Docs:** `docs/` and `README.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
