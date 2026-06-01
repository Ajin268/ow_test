# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Next.js version

This project runs **Next.js 16.2.6** with **React 19**. APIs, conventions, and file structure differ from what is common in training data. Read `node_modules/next/dist/docs/` for authoritative guidance before writing any Next.js-specific code. In particular, dynamic route `params` are a **Promise** in this version and must be unwrapped with `use(params)` — see the existing `editor/[templateId]/page.tsx` for the pattern.

## Commands

```bash
# Development server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server (after build)
npm run start

# Lint
npm run lint
```

There are no tests in this codebase.

## Architecture

### Data layer

`src/lib/templates.ts` is the single source of truth. It exports:
- `Template` interface — id, name, category, `colorPalette` (7 color fields), `defaultContent`, `previewImage`, font metadata
- `templates` array — 8 templates, each identified by a slug (`"amber-emerald"`, `"pure-serenity"`, etc.)
- `getTemplateById(id)` — used by the editor to resolve route params to a template object
- `categories` array — used by the filter bar on the templates page

All `previewImage` values currently point to `lh3.googleusercontent.com` URLs (fragile — see known issues).

### Rendering pipeline

`InvitationCard.tsx` (`src/components/`) is a single 582-line client component that renders all 8 card designs. It dispatches on `template.id` via a series of `if` blocks, each returning a fully self-contained JSX card. It accepts:
- `state: CardState` — live editor values (names, colors, font, photo, etc.)
- `template: Template` — the selected template definition
- `previewRef` — forwarded ref used by the export functions to capture the DOM node

`CardState` (exported from `InvitationCard.tsx` and re-aliased as `EditorState` in the editor page) extends `TemplateContent` with runtime editor fields (`fontFamily`, `fontStyle`, `cardBg`, `textColor`, `accentColor`, `borderColor`, `bgColor`, `couplePhoto`).

### Editor page

`src/app/editor/[templateId]/page.tsx` is a fully client-side page (~1100 lines). Key design decisions:
- All state lives in a single `useState<EditorState>`. There is **no persistence** — refreshing the page loses all edits.
- Layout is a **fixed 3-column inline-flex** (300px sidebar | fluid canvas center | 155px page-thumbs). There are no responsive breakpoints; the layout overflows horizontally on mobile.
- Export calls `html2canvas` + `jsPDF` dynamically imported on demand. This is currently broken for all templates because the preview images are cross-origin Google CDN URLs that block canvas taint.
- The "AI Assistant" panel in the sidebar shows buttons but does nothing functional.

### AI generator page

`src/app/ai-generate/page.tsx` is entirely client-side. The `generateAIResult()` function is **hardcoded keyword matching**, not a real AI call. The page links to the editor with a suggested `templateId` as a query param.

### Styling conventions

- **Tailwind CSS v4** — no `tailwind.config.*` file; configured via `@import "tailwindcss"` in `globals.css`.
- Two Google Fonts loaded in `layout.tsx` via `next/font/google`, exposed as CSS variables:
  - `--font-playfair` → Playfair Display (serif, weights 400–700, normal + italic)
  - `--font-montserrat` → Montserrat (sans, weights 300–700)
  - Use them as `font-[family-name:var(--font-playfair)]` in Tailwind or `fontFamily: "var(--font-playfair)"` inline.
- The editor and `InvitationCard` use **inline styles exclusively** — no Tailwind classes inside card renders.
- The landing page and template library use **Tailwind classes**.

### Image configuration

`next.config.ts` whitelists `lh3.googleusercontent.com` for `next/image`. Any new external image host must be added here. When template images are migrated to local paths, remove the Google CDN entry.

### Known broken features (do not rely on these working)

| Feature | Issue |
|---|---|
| PNG / PDF export | `html2canvas` fails on cross-origin Google CDN images |
| AI generation | Keyword matching only — no API call |
| State persistence | No `localStorage` or database; lost on refresh |
| Music playback | UI only — no `<audio>` element |
| Backdrop presets / Effects | State toggles but `InvitationCard` does not read them |
| Sharing | Shares editor URL, not a read-only view |
