# AGENTS.md — Personal Digital CV Website Builder

Build the **Personal Digital CV** website for Bayu Dwi Cahyono based on `CONTENT.md` and `tugas.md`.

## Stack
- **Nuxt 4** (`app/` directory structure)
- **Vue 3** (Composition API / `<script setup>`)
- **TypeScript**
- **Styling:** Tailwind CSS or custom modern CSS3 (no Nuxt UI component library)
- **Deployment target:** Vercel (via public GitHub repository, static/frontend-only, no paid backend or API)

## IMPORTANT: Knowledge Cutoff

Your training knowledge of **Nuxt 4+** is OUTDATED. Do NOT rely on training data for:
- Nuxt 4 `app/` directory structure, `nuxt.config.ts` options, or Nitro server conventions
- Auto-imported composables (`useHead`, `useSeoMeta`, `useFetch`, `useAsyncData`) and built-in components (`NuxtLink`, `NuxtPage`, `NuxtLayout`)

ALWAYS verify against official Nuxt documentation before writing code.

## Official Nuxt Documentation Sources

Before writing Nuxt code, use the official Nuxt AI endpoints:
- **Nuxt MCP Server (Preferred for search & structured lookups):** `https://nuxt.com/mcp` (streamable HTTP)
- **Nuxt LLMs.txt (Documentation index, ~5K tokens):** `https://nuxt.com/llms.txt`
- **Nuxt Full Docs (Only if deep reference is needed):** `https://nuxt.com/llms-full.txt`

## Website Build Scope & Content Contract

1. **Read `CONTENT.md` and `tugas.md` first** before scaffolding or writing components.
2. **Content Fidelity:** Populate all 8 sections from `CONTENT.md` (`Personal Profile`, `About Me`, `Education`, `Skills`, `Experience`, `Projects`, `Certificates`, `Contact`). Keep all `[PLACEHOLDER: ...]` entries clearly visible and structured so they can be filled in later.
3. **Privacy Guardrail:** Do NOT include NIM, class code, home/kost street address, phone number, or sensitive personal identifiers anywhere in the source code or public content.
4. **Design & Interactivity:** Craft an original, responsive design (desktop & mobile) with clear navigation, purposeful animations/interactions, basic SEO metadata (`useSeoMeta`), and zero broken links or console errors.
5. **Documentation:** Include a clean `README.md` describing the project, tech stack, and setup/deployment steps.

## Commands
- `pnpm dev` — start local development server
- `pnpm build` — run production build (must pass with zero errors)
- `pnpm generate` — generate static output (if deploying as static site)
- `pnpm lint` — lint and check code quality

## Browser Automation & UI Verification
- Use `agent-browser` (skill installed at `.agents/skills/agent-browser/`) to verify the running app, responsiveness (desktop & mobile), links, and console errors.
- Before first use, run `agent-browser skills get core` and follow it.

## Coding Style & Conventions

Follow the author's established Nuxt/Vue coding style (derived from `BayuDC/edurate-web` and `BayuDC/kiroku`), adapted to Nuxt 4's `app/` directory structure:

### Formatting & Syntax
- **Indentation & Quotes:** 2 spaces, semicolons (`;`), single quotes (`'`) in TypeScript/JavaScript, double quotes (`"`) in HTML template attributes, trailing commas in multiline objects/arrays, ~120-character line width.

### Vue SFC Structure (`*.vue`)
- **Block order:** Always order SFC blocks as `<script setup lang="ts">` → `<template>` → `<style scoped></style>`.
- **Auto-imports first:** Rely on Nuxt auto-imports (`ref`, `computed`, `useRoute`, `useState`, `useSeoMeta`, etc.). Only write explicit `import` statements for external packages (e.g., `@iconify/vue`) or type-only imports (`import type { ... } from '#components'` / `'#app'`).
- **Props, Emits & Models:**
  - Use TypeScript type-based declarations: `defineProps<{ ... }>()` (with `withDefaults(...)` when default values are needed).
  - Use `defineEmits<{ (e: 'eventName'): void }>()` for component events.
  - Use `defineModel()` for two-way bound form/input components.
  - Use `defineExpose({ ... })` when parent components need to trigger child methods via template refs.
- **Functions & Handlers:** Prefer `function` / `async function` declarations over `const fn = () => {}` for component handlers and helpers, using `on<Action>` naming (`onSubmit`, `onSave`, `onCancel`, `onConfirm`) and early-return guard clauses.

### Component, State & File Organization
- **Nuxt 4 `app/` adaptation:** Place source files inside `app/` (`app/app.vue`, `app/assets/`, `app/components/`, `app/composables/`, `app/layouts/`, `app/pages/`), not at the project root like in Nuxt 3.
- **Flat, PascalCase components:** Keep component names concise and domain-clear inside `app/components/` (e.g., `Main.vue`, `Modal.vue`, `Dialog.vue`, `FormClass.vue`, `BadgeStatus.vue`), using `<slot />` and named slots (`#header`, `#menu`, etc.) so pages stay thin and declarative.
- **Composables & Lightweight State:** Keep composables small and focused (`use*.ts`). For lightweight shared state without Pinia, use `useState<T>(key, () => ...)` paired with a `set<Name>(...)` helper (e.g., `useBreadcrumb` + `setBreadcrumb`). If Pinia is used, write Setup Stores (`defineStore('name', () => { ... return { ... }; })`).
- **TypeScript & Templates:** Define concise `interface` / `type` definitions for structured domain/content data; use `<template v-if="...">` wrappers to avoid extra DOM nodes, and use object/array syntax for dynamic `:class` bindings.
- **Styling:** Prefer utility-first Tailwind CSS classes directly in templates (or clean CSS tokens in `app/assets/`) rather than writing large `<style scoped>` blocks. Keep `<style scoped></style>` present at the bottom of SFCs for consistency.
