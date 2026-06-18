# Cosmos Landing Page Copy

Product: **Cosmos** (mail and calendar app, Superhuman-style, Gmail + Google Calendar, keyboard-first, multi-account)

App name meaning: a harmonious system. The "universe" of your work day.

## The copy variant

| # | Name | Angle | Hero tagline |
|---|------|-------|--------------|
| 2 | Speed | The fastest way through Gmail | The fastest way to finish your inbox. |

## How to view on the site

- `/` shows the landing page
- `/v/2` also shows the landing page

## Files in this folder

- `option-2.md`: full copy for the variant
- `variants.ts`: the TypeScript data consumed by the React components
- `index.md`: this file

## Assets to change

Current notio template assets that need to be swapped for cosmos:

| Path | Current | Replace with |
|------|---------|--------------|
| `public/logo/notio-logo-black.svg` | Notio wordmark | ✅ Created `cosmos-logo-black.svg` |
| `public/logo/notio-logo-white.svg` | Notio wordmark | ✅ Created `cosmos-logo-white.svg` |
| `public/logo/notio-icon-black.svg` | Notio icon | ✅ Created `cosmos-icon-black.svg` |
| `public/logo/notio-icon-white.svg` | Notio icon | ✅ Created `cosmos-icon-white.svg` |
| `public/illustrations/avatar-1.svg` to `avatar-3.svg` | Generic avatars | Real team photos, or remove the Team section |
| `public/logo/loom-mini-light.svg` etc. (tools) | Loom, Notion, Medium, Mailchip, Calendly | Replace with: Gmail, Google Calendar icons (or remove) |
| `src/components/transcriber.tsx` | Phone call recording mockup | Mail/calendar app screenshot mockup |
| `src/components/transcription-feature.tsx` | "Notio captures context" feature | Replace with a real cosmos feature (e.g., "Inbox Zero by lunch") |
| `src/components/team.tsx` | "Built by a nimble team of entrepreneurs" | Remove or replace with a "How it works" section |
| `src/components/testimonial.tsx` | Notio customer quotes | Replace with cosmos customer quotes |
| `src/components/pricing.tsx` | "30 minutes per month" (transcription tier) | Already partly correct, but rewrite tier copy per variant |
| `src/app/auth/login/page.tsx` | "Create a Notio Account" | ✅ Updated to "Connect your Google account" with Google OAuth |
