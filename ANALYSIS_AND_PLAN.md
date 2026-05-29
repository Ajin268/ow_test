# Forever Story — Full Project Analysis & Development Roadmap

> **Prepared:** 2026-05-27
> **Project:** Wedding Invitation Customization Platform
> **Stack:** Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

---

## 1. Executive Summary

**Forever Story** is a premium wedding invitation customization web application. The current codebase is a well-designed MVP shell with strong visual polish but several critical gaps that prevent it from functioning as a real product. This document maps every loophole found, explains why each matters, and lays out a phased plan to reach a shippable, scalable product.

---

## 2. Current Architecture Snapshot

```
Form integration/
├── index.html          ← Standalone static landing page (NOT connected to Next.js)
├── contact.html        ← Standalone static contact form (NOT connected to Next.js)
├── plan.md             ← Original MVP brainstorm
└── forever-story/      ← Next.js 15 Application (the real product)
    ├── src/app/
    │   ├── page.tsx              ← Duplicate home page
    │   ├── templates/page.tsx    ← Template library ✅
    │   ├── editor/[id]/page.tsx  ← Invitation editor ✅ (with gaps)
    │   └── ai-generate/page.tsx  ← AI generator ⚠️ (fake)
    ├── src/components/
    │   ├── InvitationCard.tsx    ← 8 card designs ✅
    │   ├── Navbar.tsx
    │   └── Footer.tsx
    └── src/lib/templates.ts      ← Template definitions ✅
```

---

## 3. Loopholes & Critical Issues Found

### 3.1 CRITICAL — Export is Non-Functional in Production

**Problem:** The editor uses `html2canvas` + `jsPDF` to export invitations, but this approach has three hard blockers:

1. **CORS on images** — All 8 template preview images use Google Image CDN URLs (`lh3.googleusercontent.com`). `html2canvas` cannot render cross-origin images without `useCORS: true` AND the image server must send `Access-Control-Allow-Origin: *`. Google's CDN does NOT do this, so every export will produce a blank or broken card.

2. **Web font rendering** — The card designs rely on Google Fonts (Playfair Display, Montserrat) loaded via `<link>` or `next/font`. `html2canvas` captures a DOM snapshot; external fonts that haven't finished loading produce fallback fonts in the export.

3. **SVG decoration loss** — Each card template contains inline SVGs (rose clusters, peacock feathers, temple arches, crescent motifs). `html2canvas` has inconsistent SVG support and frequently drops or misrenders complex SVG paths.

**Impact:** The most important feature — downloading the invitation — is broken for nearly all templates.

**Fix Required:** Replace html2canvas with a server-side rendering approach (Puppeteer/Playwright screenshot via API route, or a React-to-PDF library like `react-pdf`) OR rewrite cards as pure Canvas2D using Fabric.js/Konva.js which export natively.

---

### 3.2 CRITICAL — AI Generator is Hardcoded, Not Real AI

**Problem:** The `/ai-generate` page simulates AI with deterministic keyword matching:

```ts
// Current "AI" logic — not actual AI
if (lowerPrompt.includes("south indian")) { return southIndianTheme; }
if (lowerPrompt.includes("royal")) { return royalTheme; }
```

There is no API call to OpenAI, Gemini, or any AI service. The same prompt always returns the same result. The feature is a UI mock.

**Impact:** The core value proposition (AI-powered generation) does not exist. If this goes live, users will immediately notice the results are identical regardless of prompt variation.

**Fix Required:** Integrate a real LLM API (Gemini Flash is free-tier friendly). Define a structured prompt schema that returns `{ theme, colors, typography, tagline, content }` as JSON. Wire this to a Next.js API route at `/api/generate`.

---

### 3.3 CRITICAL — Duplicate Codebase / Split Identity

**Problem:** Two completely separate landing pages exist:

| File | Technology | Status |
|------|-----------|--------|
| `index.html` | Static HTML, CDN Tailwind | Rich sections, animations, testimonials |
| `forever-story/src/app/page.tsx` | Next.js React | Simpler, fewer sections |

These are not synced. The static HTML has more content (multiple template showcases, detailed CTA sections, rotation effects) that doesn't exist in the Next.js version. The `contact.html` form is also standalone — it submits to Web3Forms but has no connection to the Next.js app.

**Impact:** It's unclear which is production. Deploying the Next.js app means losing the richer landing page. Maintaining both means double the work.

**Fix Required:** Migrate `index.html` content fully into `forever-story/src/app/page.tsx`. Migrate `contact.html` into a Next.js page at `/contact`. Delete the standalone HTML files.

---

### 3.4 HIGH — No Persistence: All Work Is Lost on Refresh

**Problem:** The editor stores all customization in React `useState`. There is no:
- `localStorage` / `sessionStorage` save
- URL-based state (query params)
- Database save
- Draft system

The moment a user navigates away or refreshes, everything they customized is lost.

**Impact:** Users invest 10–15 minutes customizing an invitation and lose it all. This is a retention and trust killer.

**Fix Required (Minimum):** Auto-save editor state to `localStorage` keyed by `templateId`. Restore on page load.
**Fix Required (Full):** Add a save-to-database flow with shareable invitation IDs (`/invitation/[id]`).

---

### 3.5 HIGH — API Key Exposed in Public HTML

**Problem:** The Web3Forms API key is hardcoded in `contact.html`:

```html
<input type="hidden" name="access_key" value="a1c812cd-4e1a-4855-aab1-bfb10210c5dd">
```

This is visible to anyone who views source. Web3Forms keys are designed to be public (they tie to an email address), but this still means:
- Anyone can spam the contact email by scripting POST requests
- No rate limiting
- No CAPTCHA

**Impact:** Spam vulnerability on the contact endpoint.

**Fix Required:** Add `hcaptcha` or `turnstile` to the contact form. Rate-limit submissions.

---

### 3.6 HIGH — Template Images Are Fragile External URLs

**Problem:** Template `previewImage` fields point to `lh3.googleusercontent.com` URLs. These URLs:
- Are not permanent (Google rotates/expires CDN URLs)
- Can return 403 on hotlink protection
- Break the template library UI when images fail to load
- Cause the html2canvas export to fail (CORS, as noted in 3.1)

**Impact:** Template cards show broken images randomly. Users cannot export.

**Fix Required:** Host all template preview and asset images in `/public/templates/` within the Next.js app, or upload to Cloudinary/S3 with stable URLs.

---

### 3.7 HIGH — Editor Has No Mobile Layout

**Problem:** The editor page uses a fixed 3-column inline-flex layout (sidebar 300px | canvas center | page-thumbs 155px):
```tsx
<div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }}>
  {/* Left sidebar — 300px fixed */}
  <div style={{ width: 300, flexShrink: 0, ... }}>
  {/* Center canvas */}
  ...
  {/* Right thumbnails — 155px fixed */}
  <div style={{ width: 155, flexShrink: 0, ... }}>
```

All three columns have fixed pixel widths with no responsive breakpoints. On mobile:
- The layout overflows horizontally — users must scroll sideways
- The sidebar cannot be dismissed or collapsed
- There is no way to see the preview without panning right

**Impact:** The entire editing experience breaks on mobile, which is the dominant device for the target demographic (couples planning weddings use phones primarily).

**Fix Required:** Build a mobile editor with a tabbed layout (Edit / Preview tabs) or a sticky bottom preview panel.

---

### 3.8 MEDIUM — State is Never Validated or Sanitized

**Problem:** All form inputs (bride name, groom name, venue, etc.) are passed directly into card SVG and HTML rendering with no sanitization:

```tsx
<text>{content.brideName}</text>  // raw user input in SVG
```

A user entering `<script>alert(1)</script>` or SVG injection payloads could cause XSS or break the card layout.

**Impact:** XSS vulnerability, especially if invitation content is ever stored or shared via URL.

**Fix Required:** Sanitize all user text inputs before rendering. Use a library like `DOMPurify` for HTML contexts. For SVG `<text>` elements, encode HTML entities.

---

### 3.9 MEDIUM — Font Selection Is Incomplete

**Problem:** The editor has a font selector with 3 options: `Classic Serif`, `Royal Script`, `Modern Minimal`. These map to CSS font families, but:
- "Royal Script" likely requires a script font (Cormorant Garamond, Great Vibes, etc.) not loaded in the layout
- Font changes in the editor don't animate smoothly — the card re-renders abruptly
- The font selector has no visual preview of what each font looks like

**Impact:** Users cannot accurately choose fonts because they can't see them before selecting.

**Fix Required:** Add font preview rendering to the selector. Ensure all 3 font families are loaded in `layout.tsx` via `next/font/google`.

---

### 3.10 MEDIUM — Sharing Feature Is a Placeholder

**Problem:** The "Share" button in the editor calls `navigator.share()` with hardcoded placeholder text and no actual invitation URL:

```ts
await navigator.share({
  title: 'Wedding Invitation',
  text: 'Check out our wedding invitation!',
  url: window.location.href  // shares the editor URL, not a viewable invitation
})
```

Sharing the editor URL requires the recipient to have the editor open — they cannot view the invitation without editing it.

**Impact:** Users have no way to share their invitation with guests.

**Fix Required:** Create a read-only `/invitation/[id]` view page. The share URL should point there.

---

### 3.11 MEDIUM — No Loading States or Error Handling

**Problem:** The AI generator page has no loading state between when a prompt is submitted and the result appears. The photo upload in the editor has no feedback. Export buttons have no progress indication.

**Impact:** Users think the app is frozen. They click multiple times, causing duplicate actions.

**Fix Required:** Add loading spinners, skeleton states, and error messages for all async actions.

---

### 3.12 LOW — AGENTS.md Is Vague and Misleading

**Problem:** `AGENTS.md` (loaded via `CLAUDE.md`) contains only a generic warning:

```
This is NOT the Next.js you know. This version has breaking changes — APIs, conventions,
and file structure may all differ from your training data. Read the relevant guide in
node_modules/next/dist/docs/ before writing any code.
```

This is a placeholder that provides no useful guidance. `package.json` shows `"next": "^15.2.6"` which is a standard, stable release. The vague warning may cause unnecessary hesitation or confusion for AI agents and new developers.

**Fix Required:** Replace the placeholder with accurate Next.js 15 notes: App Router conventions, Server Components, async `params` (already used in the codebase), and any project-specific conventions.

---

### 3.13 LOW — No 404 / Error Page

**Problem:** Navigating to `/editor/nonexistent-template-id` renders the editor with `undefined` template data, causing a blank preview or JavaScript errors.

**Fix Required:** Add validation in the editor that redirects to `/templates` if `templateId` is not found. Add `not-found.tsx` and `error.tsx` to `src/app/`.

---

### 3.14 LOW — Accordion Sections Are UI Only

**Problem:** The editor sidebar has accordion sections for: Music, Backdrop Presets, Additional Pages, Effects, Image Upload. Most of these have the UI toggle but do nothing functional:
- **Music:** Shows a track selector but no `<audio>` element plays anything
- **Backdrop Presets:** Changes a state variable but InvitationCard doesn't read it
- **Additional Pages:** Checkbox toggles but the card only ever renders one page
- **Effects:** Sliders exist but don't connect to card rendering

**Impact:** UI promises features that don't exist, creating confusion and broken expectations.

**Fix Required:** Either implement these features or clearly mark them "Coming Soon" to set expectations.

---

## 4. Feature Gap Summary Table

| Feature | Status | Priority |
|---------|--------|----------|
| Export (PNG/PDF) | Broken | P0 |
| Real AI generation | Missing | P0 |
| Template image hosting | Broken | P0 |
| Mobile editor UX | Missing | P0 |
| State persistence (localStorage) | Missing | P1 |
| Shareable invitation link | Missing | P1 |
| User authentication | Missing | P1 |
| Database save/load | Missing | P1 |
| Input sanitization (XSS) | Missing | P1 |
| Font loading / preview | Incomplete | P2 |
| Loading states | Missing | P2 |
| Music playback | Placeholder | P2 |
| RSVP system | Placeholder | P3 |
| Multi-page invitations | Placeholder | P3 |
| Animation effects | Placeholder | P3 |

---

## 5. Revised Development Roadmap

### Phase 0 — Codebase Unification (1–2 days)

**Goal:** Single source of truth. No more split static HTML / Next.js.

- [ ] Migrate `index.html` landing page content into `src/app/page.tsx`
- [ ] Create `src/app/contact/page.tsx` replacing `contact.html`
- [ ] Delete root-level `index.html` and `contact.html`
- [ ] Update `AGENTS.md` with correct Next.js version (15.x)
- [ ] Fix `next.config.ts` image domains to remove expired Google CDN hosts
- [ ] Add `not-found.tsx` and `error.tsx` to `src/app/`

---

### Phase 1 — Fix Core Broken Features (1 week)

**Goal:** Template export works. Images are stable. Editor doesn't lose state.

#### 1A. Template Image Hosting
- [ ] Download all 8 template preview images and place in `public/templates/previews/`
- [ ] Update `src/lib/templates.ts` to use local `/templates/previews/image.jpg` paths
- [ ] Add background asset images to `public/templates/assets/`
- [ ] Update `next.config.ts` to remove external image domains no longer needed

#### 1B. Export Fix
- [ ] Evaluate approach: **Option A** — Server-side screenshot via Playwright API route; **Option B** — Rewrite InvitationCard as Fabric.js canvas
- [ ] Recommended: **Implement a `/api/export` route using Puppeteer/Playwright** that:
  1. Receives invitation state as JSON POST body
  2. Renders the invitation in a headless browser
  3. Returns PNG/PDF binary
- [ ] Add `@sparticuz/chromium` (for serverless) or configure local Playwright
- [ ] Replace `html2canvas` call in editor with a fetch to `/api/export`
- [ ] Add download progress state with a loading indicator

#### 1C. Editor State Persistence
- [ ] On every state change in editor, `JSON.stringify` and save to `localStorage` at key `forever-story-draft-${templateId}`
- [ ] On editor mount, read from `localStorage` and hydrate state
- [ ] Add "Clear Draft" button in editor toolbar
- [ ] Show "Draft saved" badge in editor header

#### 1D. Error Handling & Loading States
- [ ] Add loading skeleton to template library page
- [ ] Add spinner to AI generator while "generating"
- [ ] Add export progress modal with cancel option
- [ ] Guard editor against unknown `templateId` with redirect

---

### Phase 2 — Real AI Integration (1 week)

**Goal:** The AI generator produces genuinely unique results from any prompt.

#### 2A. API Route Setup
- [ ] Create `src/app/api/generate/route.ts`
- [ ] Integrate **Google Gemini Flash API** (free tier, generous limits)
  - Alt: OpenAI GPT-4o-mini (paid but reliable)
- [ ] Store API key in `.env.local` as `GEMINI_API_KEY=...`
- [ ] Never commit `.env.local` (verify `.gitignore` includes it)

#### 2B. Prompt Engineering
Design a structured system prompt:
```
You are a luxury wedding invitation designer. Given a user's description of their wedding, 
return ONLY valid JSON with this exact schema:
{
  "theme": string,
  "primaryColor": string (hex),
  "secondaryColor": string (hex),
  "accentColor": string (hex),
  "fontStyle": "serif" | "sans" | "script",
  "tagline": string (max 12 words, poetic),
  "brideNameDefault": string,
  "groomNameDefault": string,
  "venueDefault": string,
  "familyLineDefault": string,
  "suggestedTemplateId": string (one of: classic, traditional, royal, floral, minimal, southIndian, christian, muslim)
}
```

#### 2C. Error Handling
- [ ] Return fallback theme JSON if AI call fails
- [ ] Show clear error message if API is unavailable
- [ ] Add rate limiting per IP (`1 generation per 10 seconds`)
- [ ] Display token/generation limits if approaching free tier cap

#### 2D. AI Text Suggestions in Editor
- [ ] Add "Suggest tagline" button in text editing section
- [ ] Add "Rewrite elegantly" button for family line / venue text
- [ ] These call `/api/suggest` with context, return 3 options for user to choose

---

### Phase 3 — User System & Persistence (2 weeks)

**Goal:** Users can save invitations, come back later, and share with guests.

#### 3A. Authentication
- [ ] Add **NextAuth.js** (now Auth.js) with Google OAuth provider
- [ ] Add optional guest session via JWT cookie (no signup required to try)
- [ ] Login/register page at `/auth/login`
- [ ] Navbar shows user avatar when logged in

#### 3B. Database
- [ ] Choose **PostgreSQL** (Supabase free tier recommended for fast setup)
- [ ] Install `@prisma/client` + `prisma`
- [ ] Define schema:

```prisma
model User {
  id          String       @id @default(cuid())
  email       String       @unique
  name        String?
  invitations Invitation[]
  createdAt   DateTime     @default(now())
}

model Invitation {
  id         String   @id @default(cuid())
  userId     String?
  templateId String
  content    Json
  theme      Json
  isPublic   Boolean  @default(false)
  shareSlug  String?  @unique
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  User       User?    @relation(fields: [userId], references: [id])
}
```

#### 3C. Save & Load Invitations
- [ ] "Save" button in editor calls `POST /api/invitations`
- [ ] Dashboard page at `/dashboard` lists saved invitations
- [ ] "Open" button loads invitation by ID into editor
- [ ] Auto-save every 30 seconds if user is logged in

#### 3D. Shareable Invitation View
- [ ] Create read-only view at `/invitation/[shareSlug]`
- [ ] "Share" button generates a `shareSlug` and copies URL to clipboard
- [ ] View page renders the InvitationCard at full screen, no editor chrome
- [ ] Add OG meta tags to the share page for social media previews

---

### Phase 4 — Image Storage & Photo Upload (1 week)

**Goal:** User-uploaded couple photos persist and display correctly in exports.

#### 4A. Storage Backend
- [ ] Set up **Cloudinary** account (free tier: 25GB storage, 25GB bandwidth/month)
- [ ] Add `next-cloudinary` package
- [ ] Create `POST /api/upload` route that accepts `multipart/form-data` and returns Cloudinary URL

#### 4B. Editor Photo Upload Flow
- [ ] Replace current `FileReader` base64 approach with upload to `/api/upload`
- [ ] Show upload progress bar
- [ ] Store returned Cloudinary URL in invitation content (not base64 blob)
- [ ] Add image crop modal using `react-image-crop` before upload

#### 4C. Template Asset Migration
- [ ] Upload all template background images to Cloudinary with consistent naming
- [ ] Update `templates.ts` to use Cloudinary URLs with transformation parameters
- [ ] Use Cloudinary auto-format and auto-quality for performance

---

### Phase 5 — Mobile Editor & Accessibility (1 week)

**Goal:** Full editing experience on mobile. Basic accessibility compliance.

#### 5A. Mobile Editor Layout
- [ ] Replace grid layout with responsive tabs on `< lg` screens:
  - Tab 1: **Edit** — all accordion sections
  - Tab 2: **Preview** — sticky card preview with zoom
- [ ] Add floating "Preview" FAB button on mobile that opens a modal with the card
- [ ] Test editor on iPhone SE (375px), iPhone 14 (390px), iPad (768px)

#### 5B. Typography Controls Enhancement
- [ ] Load all 3 fonts via `next/font/google`:
  - Classic Serif → Playfair Display
  - Royal Script → Cormorant Garamond Italic
  - Modern Minimal → Inter or DM Sans
- [ ] Show font name in preview rendered in that font in the selector dropdown
- [ ] Add font size slider (per section: title, names, body, details)

#### 5C. Accessibility
- [ ] Add `aria-label` to all icon-only buttons
- [ ] Add `role="img"` and `aria-label` to SVG decorations in cards
- [ ] Color swatches: add `title` attribute showing color name
- [ ] Editor sections: use `<fieldset>` + `<legend>` grouping
- [ ] Test with screen reader (NVDA/VoiceOver)
- [ ] Add `prefers-reduced-motion` checks to Framer Motion animations

---

### Phase 6 — Contact Form Hardening (2 days)

**Goal:** Contact form is secure, spam-resistant, and part of the Next.js app.

- [ ] Move form to `src/app/contact/page.tsx`
- [ ] Replace Web3Forms with Next.js API route `POST /api/contact` that:
  - Validates all fields server-side
  - Rate-limits to 5 submissions per IP per hour
  - Sends email via **Resend** or **Nodemailer + SMTP**
- [ ] Add Cloudflare Turnstile CAPTCHA (free, privacy-friendly)
- [ ] Remove raw API key from any client-side code
- [ ] Add honeypot field to catch bots

---

### Phase 7 — RSVP System (2 weeks)

**Goal:** Couples can collect and manage RSVPs from guests.

#### 7A. RSVP Form
- [ ] Each invitation can have an RSVP link at `/rsvp/[invitationId]`
- [ ] RSVP form fields: Name, Email, Attending (Yes/No/Maybe), Guest count, Dietary requirements, Message
- [ ] Guest submits → stored in `RSVP` database table

#### 7B. RSVP Dashboard
- [ ] Couple sees RSVP dashboard at `/dashboard/[invitationId]/rsvp`
- [ ] Stats: total invited, confirmed attending, pending, declined
- [ ] Guest list table with export to CSV
- [ ] Email notification when new RSVP received

---

### Phase 8 — Music & Animation (Phase 2 premium features)

**Goal:** Differentiation features that justify a premium tier.

#### 8A. Music
- [ ] Replace music badge placeholder with actual `<audio>` element
- [ ] 10 royalty-free wedding music tracks in `/public/music/`
- [ ] Auto-play on invitation view page (with user gesture requirement)
- [ ] Volume control in invitation view

#### 8B. Animated Invitations
- [ ] Add Framer Motion entrance animations to InvitationCard (fade-in, reveal)
- [ ] Particle effects option (rose petals, confetti, sparkles) using `tsparticles`
- [ ] Video background option for digital invitations

---

## 6. Security Checklist

| Item | Status | Fix Phase |
|------|--------|-----------|
| Web3Forms key in public HTML | ⚠️ Exposed | Phase 6 |
| User text inputs not sanitized (XSS) | ❌ Missing | Phase 1 |
| No CSRF protection on API routes | ❌ Missing | Phase 3 |
| No rate limiting on AI endpoint | ❌ Missing | Phase 2 |
| No rate limiting on contact form | ❌ Missing | Phase 6 |
| `.env.local` in `.gitignore` | ✅ OK | — |
| User passwords (if added) must be bcrypt hashed | — | Phase 3 |
| File upload type/size validation | ❌ Missing | Phase 4 |
| SQL injection (when DB added) | — | Phase 3 (Prisma parameterizes) |

---

## 7. Performance Checklist

| Item | Status | Recommendation |
|------|--------|----------------|
| Template preview images (external CDN) | ⚠️ Fragile | Move to `/public` or Cloudinary |
| InvitationCard.tsx (580+ lines, complex SVG) | ⚠️ Heavy | Split into 8 separate card files |
| No lazy loading on template grid | ❌ Missing | Add `loading="lazy"` + React.lazy |
| No image size optimization | ❌ Missing | Use `next/image` for all images |
| Framer Motion bundle size | ⚠️ Large | Use `framer-motion/dist/dom` tree-shaking |
| No caching headers on API routes | — | Add `Cache-Control` for static data |

---

## 8. Recommended Final Folder Structure

```
forever-story/src/
├── app/
│   ├── page.tsx                    ← Landing (migrated from index.html)
│   ├── contact/page.tsx            ← Contact (migrated from contact.html)
│   ├── templates/page.tsx
│   ├── editor/[templateId]/page.tsx
│   ├── ai-generate/page.tsx
│   ├── dashboard/page.tsx          ← NEW: saved invitations
│   ├── invitation/[slug]/page.tsx  ← NEW: read-only shareable view
│   ├── rsvp/[invitationId]/page.tsx← NEW: guest RSVP form
│   ├── auth/login/page.tsx         ← NEW: login
│   ├── api/
│   │   ├── generate/route.ts       ← NEW: real AI generation
│   │   ├── suggest/route.ts        ← NEW: AI text suggestions
│   │   ├── export/route.ts         ← NEW: server-side export
│   │   ├── upload/route.ts         ← NEW: image upload to Cloudinary
│   │   ├── contact/route.ts        ← NEW: contact form submission
│   │   └── invitations/
│   │       ├── route.ts            ← NEW: CRUD invitations
│   │       └── [id]/route.ts
│   ├── not-found.tsx               ← NEW
│   └── error.tsx                   ← NEW
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── cards/                      ← REFACTOR: split InvitationCard
│   │   ├── ClassicCard.tsx
│   │   ├── TraditionalCard.tsx
│   │   ├── RoyalCard.tsx
│   │   ├── FloralCard.tsx
│   │   ├── MinimalCard.tsx
│   │   ├── SouthIndianCard.tsx
│   │   ├── ChristianCard.tsx
│   │   ├── MuslimCard.tsx
│   │   └── index.tsx               ← dispatcher
│   ├── editor/
│   │   ├── TextPanel.tsx
│   │   ├── TypographyPanel.tsx
│   │   ├── ColorPanel.tsx
│   │   ├── ImagePanel.tsx
│   │   └── MusicPanel.tsx
│   └── ui/                         ← shared UI primitives
├── lib/
│   ├── templates.ts
│   ├── ai.ts                       ← NEW: AI API client
│   ├── export.ts                   ← NEW: export helpers
│   └── db.ts                       ← NEW: Prisma client singleton
├── types/
│   └── index.ts                    ← consolidated TypeScript types
public/
├── templates/
│   ├── previews/                   ← template card images
│   └── assets/                     ← background textures
└── music/                          ← wedding music tracks
```

---

## 9. Immediate Next Steps (This Week)

1. **Fix template images** — download and host locally (2 hours)
2. **Fix export** — implement `/api/export` with Playwright (1 day)
3. **Fix localStorage persistence** — editor should survive refresh (2 hours)
4. **Add input sanitization** — DOMPurify on all card text inputs (1 hour)
5. **Migrate contact form** into Next.js with server-side submission (3 hours)
6. **Replace AI mock** with Gemini API call (4 hours)

Total estimated time to fix all P0/P1 issues: **~1 week of focused development**

---

## 10. Success Metrics for MVP Launch

| Metric | Target |
|--------|--------|
| Export success rate | > 95% |
| Editor load time | < 2s |
| Mobile usability score (Lighthouse) | > 85 |
| Core Web Vitals (LCP) | < 2.5s |
| AI generation response time | < 4s |
| Contact form spam rate | < 1% |
| Template image 404 rate | 0% |

---

*This document supersedes the original `plan.md`. Keep this file updated as features are completed.*
