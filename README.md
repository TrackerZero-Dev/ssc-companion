# SSC Companion

**SSC Companion** is an all-in-one companion toolkit and data hub designed for the *Subway Surfers City* Fandom Wiki community and players. It provides meta data visualizers, farming run calculators, an upgrade cost calculator, Lua data module generators, and a shareable Combo Card Generator with custom theme engines and typography.

---

## 🌟 Key Features

### 🎴 Combo Card Generator
- **Shareable Card Builder**: Craft high-resolution, aesthetic info cards for any Surfer, Board, and Crew combination.
- **Dynamic Wiki Perk Parsing**: Automatically extracts live ability perks, descriptions, and mastery unlock requirements directly from the Subway Surfers City Fandom Wiki.
- **Curated & Dynamic Theme Engine**: Choose from handcrafted premium themes (Neon, Cyberpunk, Royal Gold, Minimalist, Pastel, etc.) or automatically extract dynamic color palettes directly from character and board artwork.
- **Typography Engine**: Integrated Google Fonts library with curated font pairings (Display, Sans-serif, Serif, Monospace, Handwriting, Retro) plus support for importing custom Google Fonts.
- **Meta Stats & Fallback Engine**: Live integration with score (RPPM) and coin (CPM) farming databases. Automatically detects exact crew match runs and seamlessly falls back to crew-independent baseline stats with clear status indicators.
- **100% WYSIWYG High-Res Export**: Generates pixel-perfect, high-DPI PNG downloads using isolated offscreen 1:1 canvas rendering and embedded base64 font stylesheets.

### 💰 Coin & Score Farming Meta
- **Live Wiki Data Synchronization**: Connects to Fandom Wiki modules (`Module:CoinFarmingData` and `Module:ScoreFarmingData`) and parses them into responsive, searchable tables.
- **Accurate Mathematical Formulas**: Calculates precise **Coins Per Minute (CPM)** and **Run Points Per Minute (RPPM)** normalized by character levels, board multipliers, and global bonuses.
- **Interactive Calculator**: Test custom run scenarios to compute projected scores, coins, and farming efficiency.
- **Lua Code Generator**: Instantly produces clean, formatted Lua table code ready to paste directly into Wiki Data Modules.

### ⚡ Upgrade Cost Calculator
- **Resource Planner**: Accurately calculate the exact Coins, Tokens, and Character/Board Cards required to upgrade characters and boards across any level range.

### 🌐 Localization & Interface
- Built with internationalization architecture (`i18next`), currently configured for **English (EN)**.

### 🌓 Aesthetic UI & Theme System
- Built with a fluid, accessible interface supporting both **Light and Dark themes**, persistent local preferences, and toast notifications.

---

## 📑 Application Navigation

1. **Hub / Dashboard**: Quick access to all utilities and modules.
2. **Farming Hub**:
   - **Coin Farming**: Track, analyze, and filter coin farming combinations.
   - **Score Farming**: Track, analyze, and filter high-score farming combinations.
   - **How it Works**: Deep dive into game mechanics, math formulas, RPPM/CPM normalization, and multipliers.
   - **How to Contribute**: Run guidelines for submitting data to wiki maintainers.
3. **Combo Cards**: Design and export customized combo profile cards.
4. **Upgrade Calculator**: Compute costs and resource requirements for level progressions.
5. **Settings & Legal**: Theme toggles, cache and storage management, terms, privacy policy, and credits.

---

## 🛠️ Contributor Mode

Contributor Mode provides advanced calculation forms and Lua code generators designed for Wiki maintainers.
- **To Unlock**: Tap the header or title in the Farming section 5 times in quick succession.
- **Features Unlocked**: Reveals the "Add & Update Data" calculation forms in the Coin and Score Farming tabs, along with the Lua Code Generator.

---

## 💻 Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (`motion/react`)
- **Card Exporting**: `html-to-image`
- **Wikitext Parser**: `wtf_wikipedia`
- **Color Extraction**: `node-vibrant`
- **Client Storage**: `idb-keyval` (IndexedDB)
- **Internationalization**: `i18next` + `react-i18next`

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

1. **Clone the repository** (or extract project files):
   ```bash
   git clone <repo-url>
   cd ssc-companion
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

### Building for Production

```bash
npm run build
```
Generates optimized static assets in the `dist/` directory ready for deployment on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

---

## 🌐 Fandom Modules Integrated
- [Module:CoinFarmingData](https://subway-surfer-city.fandom.com/wiki/Module:CoinFarmingData)
- [Module:ScoreFarmingData](https://subway-surfer-city.fandom.com/wiki/Module:ScoreFarmingData)
- [Coin Farming Meta](https://subway-surfer-city.fandom.com/wiki/Coin_Farming_Meta)
- [Score Farming Meta](https://subway-surfer-city.fandom.com/wiki/Score_Farming_Meta)

---

## 🤝 Contributing
For submitting game data, please follow the guidelines in the **How to Contribute** tab or reach out to `Tracker0Zero` and `Zae_Simpson` on the Subway Surfers City Fandom Wiki Message Walls.
