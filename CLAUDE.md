# CLAUDE.md — Free Password Generator · Project Blueprint

> Reference for Claude Code (and future AI sessions) when making changes to this app.
> Keep this file updated whenever the structure, scripts, or credentials change.

---

## 1. Overview

A cryptographically secure, 100% client-side password generator by Daryl John Tadeo. Built with React 19,
Vite, and Tailwind CSS 3.4, hosted on Netlify at https://freepasswordgenerat0r.netlify.app/. No backend —
generation, scoring, and export all happen in the browser. The only network call in the app is the
optional contact form (Web3Forms).

## 2. Project Structure

`src/components/PasswordGenerator.jsx` is a thin orchestrator holding only `showContact` state, calling
`usePasswordGenerator()`, and composing: `Header`, `PasswordDisplay`, `Controls` (which renders
`LengthSlider` + `AdvancedOptions`), `BulkOutput` (when generating more than one), `HistoryPanel` (when
toggled open), `HowItWorks`, `CollabCta`, `BuyMeACoffee`, `ContactModal`, `Footer`, plus `ErrorBoundary`
(top-level crash fallback, wired in `main.jsx`).

- `src/hooks/usePasswordGenerator.js` — **one combined hook** holding everything: password/bulk state,
  options, length, quantity, history, copy state, and all handlers. Kept as a single hook (like
  `KeyboardTesterPro`/`CodeDiff`, unlike `PdfToBase64`'s split hooks) because generation, strength,
  entropy, and history are all derived from the same options/length/quantity state.
- `src/lib/passwordGenerator.js` — pure, testable functions: `CHAR_SETS`, `buildCharset`, `generateOne`
  (the actual crypto-random generation + Fisher-Yates shuffle), `calculateStrength` (8-point score →
  `weak`/`fair`/`strong`/`very-strong` level, no UI concerns), `calculateEntropyBits` (log2 entropy),
  `sliderToLength`/`lengthToSlider` (log-scale mapping for the length slider). The strength labels/colors/
  icons themselves live in `PasswordDisplay.jsx` as a `STRENGTH_META` lookup table keyed by level — the
  lib layer stays free of React/JSX concerns.
- `src/lib/contact.js` — `submitContactForm`, reads the Web3Forms key from env.
- `src/test/setup.js` — Vitest + Testing Library setup (jest-dom matchers, RTL `cleanup` after each test).
- Tests are colocated next to the file they cover (`passwordGenerator.js` / `passwordGenerator.test.js`,
  `ContactModal.jsx` / `ContactModal.test.jsx`), not in a separate `tests/` folder.
- No routes, no global state library — `AdvancedOptions` owns its own open/close state locally, all other
  state lives in `usePasswordGenerator`.
- `src/main.jsx` mounts `<PasswordGenerator />` (wrapped in `ErrorBoundary`) into `#root`. There is no
  `App.jsx`/`App.css` — they were a trivial wrapper and an unused legacy reset, removed (same cleanup as
  every sibling repo).
- `index.html` contains all SEO meta tags, Open Graph tags, JSON-LD structured data, and the GA4 snippet.

## 3. Build, Dev, and Quality Gates

```
npm install         # install dependencies
npm run dev          # start Vite dev server at http://localhost:5173
npm run build         # production build → dist/
npm run preview       # preview production build locally
npm run lint           # ESLint (flat config), zero warnings expected
npm run check-types     # tsc --noEmit (allowJs, checkJs off — opt-in per file/as files are converted)
npm run format          # Prettier --write over src/**/*.{js,jsx,css}
npm run format:check     # Prettier --check, used in CI
npm test                  # Vitest run (jsdom environment)
```

CI (`.github/workflows/ci.yml`) runs lint → check-types → format:check → test → build on every push/PR to `main`.

Netlify deploys automatically from GitHub on push to main. Build command: `npm run build`, publish dir: `dist`.
`netlify.toml` at the root handles SPA redirects. `dist/`, `.env`, and `.DS_Store` are gitignored — `dist/`
used to be tracked in git (a stale committed build causing working-tree drift) and was untracked as part
of this cleanup.

**Node version note**: this environment runs Node 20.11.0. `eslint`/`@eslint/js` are pinned to `^9`
(their `10.x` majors require `util.styleText`, added in a newer Node) and `jsdom`/
`@testing-library/jest-dom` are pinned to versions whose `engines` range includes Node 20 (their newest
majors require Node 22+). If a fresh `npm install` pulls in a newer major of any of these and things
break, re-pin rather than trying to upgrade Node in this environment.

---

## 4. Credentials

The Web3Forms access key is **not** hardcoded in source — it's read from `VITE_WEB3FORMS_ACCESS_KEY` in
a local, gitignored `.env` (see `.env.example` for the variable name; get the actual value from the
Web3Forms dashboard or a teammate, not from git history). Before this refactor the key was a real,
committed secret in `ContactModal.jsx` (and re-documented in plaintext in
`.github/copilot-instructions.md`) — treat it as compromised if it's ever needed for reference.

| Service | Value |
|---|---|
| Web3Forms email | `daryltadss.workemail@gmail.com` |
| Google Analytics 4 ID | `G-TXHWFKY5VY` (this app's own ID — do not reuse another sub-app's) |
| Live URL | `https://freepasswordgenerat0r.netlify.app/` |
| GitHub | `https://github.com/Tadxss/PasswordGeneratorPro` |

## 5. Design System

Same shared sub-app slate palette, purple accent for primary UI (matches the portfolio/`KeyboardTesterPro`
convention of one dominant brand color per app, purple here):

- Background: `bg-slate-900`, Cards: `bg-slate-800`, Header/Footer: `bg-slate-950`
- Primary accent: purple — `text-purple-400`, `bg-purple-600 hover:bg-purple-700`
- Strength colors: red (weak) → orange (fair) → yellow (strong) → emerald (very strong)
- Text: white headings, `text-slate-300` body, `text-slate-400` muted
- Icons: Lucide React; generated passwords use `font-mono`
- Page layout: sticky header + content flow, no explicit `min-h-screen flex-col` wrapper needed since the
  footer naturally follows the content

## 6. Core Password Logic (in `lib/passwordGenerator.js`)

- **RNG**: exclusively `crypto.getRandomValues()` — **never `Math.random()`**. Used for the bulk random
  fill, each "at least one char per selected category" pick, and the Fisher-Yates shuffle.
- **Generation** (`generateOne`): builds one required char per enabled category first (guarantees
  complexity), fills the remainder by modulo-indexing into the combined charset, concatenates and
  truncates to length, then Fisher-Yates shuffles using a second `crypto.getRandomValues` call.
- **Exclude-ambiguous**: swaps in `*Clean` charset variants (no `0/O`, `l/1/I`, etc.) for
  uppercase/lowercase/numbers when enabled; symbols has no "clean" variant and is always included as-is.
- **Strength** (`calculateStrength`): an 8-point additive score (length thresholds + one point each for
  uppercase/lowercase/digit/symbol presence) mapped to a `level` string — this is a simple heuristic, not
  the same thing as the separate entropy calculation below.
- **Entropy** (`calculateEntropyBits`): standard `length * log2(charsetSize)` bits, shown alongside
  charset size and length in `PasswordDisplay`.
- **Length slider**: `sliderToLength`/`lengthToSlider` map a 0–100 linear slider to a 4–128 character
  range on a log scale (`4 * 32^(s/100)`) so the low end of the range isn't compressed.
- **`toggleOption` guard** (in the hook, not the lib): refuses to disable the last remaining enabled
  character type, so the charset can never become empty through the UI.

## 7. ContactModal

Title is **"Contact the Developer"** — matches the DarylJohnTadeo/FreeJsonFormatterBeautifier convention.
Form labels use inline Lucide icons, subject line
`Password Generator Pro — Message from ${formData.name}`, submission through `lib/contact.js` rather than
an inline `fetch` in the component.
