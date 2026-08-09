# Copilot Instructions — Password Generator Pro

A cryptographically secure password generator built with React 19, Vite, and Tailwind CSS 3.4.
Live at: https://freepasswordgenerat0r.netlify.app/
GitHub: https://github.com/Tadxss/PasswordGeneratorPro

## Project Structure

```
src/
  components/
    PasswordGenerator.jsx  ← thin orchestrator: showContact state, calls usePasswordGenerator(),
                              composes the pieces below
    Header.jsx             ← sticky header + history toggle
    PasswordDisplay.jsx    ← password text, strength badge/bars, entropy row, show/copy
    Controls.jsx           ← composes LengthSlider + AdvancedOptions + Generate button
    LengthSlider.jsx       ← length slider + quick presets
    AdvancedOptions.jsx    ← character-type toggles, exclude-ambiguous, quantity; owns its own
                              open/close state
    BulkOutput.jsx         ← generated-passwords list + download .txt
    HistoryPanel.jsx       ← password history list
    HowItWorks.jsx         ← static info section
    CollabCta.jsx          ← "Got an idea" banner
    Footer.jsx             ← full footer
    BuyMeACoffee.jsx       ← support banner
    ContactModal.jsx       ← contact form modal, submits via lib/contact.js
    ErrorBoundary.jsx      ← top-level crash fallback, wired in main.jsx
  hooks/
    usePasswordGenerator.js ← ALL state + generation/copy/history logic
  lib/
    passwordGenerator.js     ← pure functions: CHAR_SETS, buildCharset, generateOne,
                               calculateStrength, calculateEntropyBits, sliderToLength/lengthToSlider
    contact.js                ← submitContactForm, reads the Web3Forms key from env
  test/
    setup.js                   ← Vitest + Testing Library setup
  main.jsx
index.html                 ← SEO meta, OG tags, GA4, JSON-LD
netlify.toml               ← SPA redirect rule + build config
public/
  sitemap.xml
  robots.txt
```

Tests are colocated next to the file they cover (`passwordGenerator.js` / `passwordGenerator.test.js`,
`ContactModal.jsx` / `ContactModal.test.jsx`), not in a separate `tests/` folder. See `CLAUDE.md` for the
full convention writeup (this file is a quick-reference summary of it).

## Build, Dev, and Quality Gates

```
npm install         # install dependencies
npm run dev          # start Vite dev server at http://localhost:5173
npm run build         # production build → dist/
npm run preview       # preview production build locally
npm run lint           # ESLint (flat config), zero warnings expected
npm run check-types     # tsc --noEmit (allowJs, checkJs off — opt-in per file)
npm run format          # Prettier --write over src/**/*.{js,jsx,css}
npm run format:check     # Prettier --check, used in CI
npm test                  # Vitest run (jsdom environment)
```

CI (`.github/workflows/ci.yml`) runs lint → check-types → format:check → test → build on every push/PR.

Deploys automatically from GitHub via Netlify on push to main. `dist/` used to be tracked in git (a
stale committed build) and was untracked as part of this cleanup — it's now gitignored. Node.js 20 is in
use — pin `eslint`/`@eslint/js` to `^9` and `jsdom`/`@testing-library/jest-dom` to versions compatible
with Node 20 (their newest majors require Node 22+) if you ever reinstall from scratch.

## Design System

- Background: `bg-slate-900`, Cards: `bg-slate-800`, Header/Footer: `bg-slate-950`
- Accent: purple — `text-purple-400`, `border-purple-500`, `bg-purple-600 hover:bg-purple-700`
- Text: white headings, `text-slate-300` body, `text-slate-400` muted
- Icons: Lucide React
- Page layout: `flex flex-col min-h-screen` root + `flex-1` on `<main>` to pin footer

## ContactModal Conventions

- Title: "Contact the Developer" (with `<Mail>` icon)
- Form labels use inline Lucide icons — `<User>`, `<Mail>`, `<MessageSquare>` (w-3.5 h-3.5 inline mr-1.5)
- Body wrapper must have `text-left` class: `<div className="px-6 py-5 text-left">`
- Web3Forms `access_key` is **not** hardcoded — `lib/contact.js` reads it from
  `VITE_WEB3FORMS_ACCESS_KEY` in a local, gitignored `.env` (see `.env.example`; get the real value from
  the Web3Forms dashboard or a teammate, not from git history — the key was previously a real, committed
  secret in this repo, treat it as compromised if it's ever needed for reference)
- Subject line: `Password Generator Pro — Message from ${formData.name}`

## Password Generation

Uses the Web Crypto API (`window.crypto.getRandomValues`) — never `Math.random()`.
All generation is 100% client-side; no data is ever sent to a server.

## Shared Identity

- Footer "Daryl John Tadeo" links to `https://daryljohntadeo.space/`
- Buy Me a Coffee copy: `"Found this useful? Support the work —"`
- GA4 ID: `G-TXHWFKY5VY` (this app's own ID — the portfolio and other sub-apps use different IDs, don't
  copy one app's GA4 ID into another)

For the full cross-project design system reference, see `COPILOT.md` in the DarylJohnTadeo portfolio repo.
