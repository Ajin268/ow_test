# Forever Story — Developer & Agent Notes

## Next.js version: 16.2.6

This project runs **Next.js 16.2.6** with **React 19**. Key differences from common training data:

### Async params (breaking change)
Dynamic route `params` and `searchParams` are now **Promises**. Always unwrap with `use()` in Client Components or `await` in Server Components:

```tsx
// Client Component — correct pattern (used throughout this codebase)
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  ...
}
```

### All pages are Client Components
Every page in this project uses `"use client"`. There are no React Server Components currently. Do not add `async` to page functions without converting them to Server Components first.

### App Router conventions
- Route files: `page.tsx`, `layout.tsx`, `not-found.tsx`, `error.tsx` (`error.tsx` must be `"use client"`)
- API routes: `route.ts` with named exports `GET`, `POST`, etc.
- `layout.tsx` at `src/app/layout.tsx` wraps all pages — fonts and global CSS are loaded here

### Font CSS variables
Two fonts are loaded in `layout.tsx` via `next/font/google`:
- `--font-playfair` → Playfair Display (serif)
- `--font-montserrat` → Montserrat (sans)

Use them as `font-[family-name:var(--font-playfair)]` in Tailwind or `fontFamily: "var(--font-playfair)"` in inline styles.

### Tailwind CSS v4
No `tailwind.config.*` file. Configured via `@import "tailwindcss"` in `globals.css`. Arbitrary values like `font-[family-name:var(--font-variable)]` are supported.

### Image domains
External images must be whitelisted in `next.config.ts`. Currently only `lh3.googleusercontent.com` is allowed. Add new hostnames under `images.remotePatterns`.

### Environment variables
Server-only variables (API keys) go in `.env.local`. Never prefix them with `NEXT_PUBLIC_` unless they must be exposed to the browser.
- `GEMINI_API_KEY` — Gemini Flash for AI generation (`/api/generate`)
- `WEB3FORMS_KEY` — Contact form email delivery (`/api/contact`)
