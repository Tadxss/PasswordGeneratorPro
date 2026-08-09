# Free Password Generator

A cryptographically secure, 100% client-side password generator — configurable length, character types,
bulk generation, history, and strength/entropy feedback. Nothing ever leaves your browser.

## ✨ Features
- 🔐 Cryptographically secure — uses `crypto.getRandomValues()`, never `Math.random()`
- 🎚️ Log-scale length slider (4–128 characters) with quick presets
- 🔤 Toggle uppercase/lowercase/numbers/symbols, with an ambiguous-character exclusion option
- 📦 Bulk generation (up to 50 at once) with `.txt` export
- 🕘 Rolling 50-entry password history
- 📊 Strength meter and Shannon-entropy display
- 🔒 100% private — passwords never leave your browser

## 🛠️ Tech Stack
| Category       | Technologies                 |
|----------------|------------------------------|
| Frontend       | React 19, JavaScript (ES6+)  |
| Build Tool     | Vite                         |
| Styling        | Tailwind CSS                 |
| Icons          | Lucide React                 |
| Testing        | Vitest, React Testing Library |
| Deployment     | Netlify                      |

## 🚀 Quick Start
### Prerequisites
- Node.js ≥20
- npm

### Installation
```bash
git clone https://github.com/Tadxss/PasswordGeneratorPro.git
cd PasswordGeneratorPro
npm install
cp .env.example .env   # fill in VITE_WEB3FORMS_ACCESS_KEY
npm run dev
```

### Scripts
```bash
npm run dev            # start the dev server
npm run build           # production build → dist/
npm run preview          # preview the production build locally
npm run lint               # ESLint
npm run check-types         # TypeScript check (tsc --noEmit)
npm run format                # Prettier --write
npm run format:check           # Prettier --check
npm test                        # run the Vitest suite
```

See `CLAUDE.md` for the full project structure and conventions.
