# SSC Companion

**SSC Companion** is an all-in-one companion toolkit and data hub designed for the *Subway Surfers City* Fandom Wiki community and players. It provides meta data visualizers, farming run calculators, an upgrade cost planner, Lua data module generators, and a shareable Combo Card Generator with custom themes and typography.

---

## 🌟 Key Features

### 🎴 Combo Card Generator
- **Shareable Card Builder**: Craft high-resolution info cards for any Surfer, Board, and Crew combination, or launch directly from any row in the Farming tables.
- **Crew Perk Popover Modal**: Hover or tap any crew member portrait on the card to inspect their perks and max-level values on demand.
- **Dynamic Wiki Perk Parsing**: Uses `wtf_wikipedia` and `User:Tracker0Zero/ComboRegistry` to fetch live ability perks, descriptions, and max stat values directly from the Subway Surfers City Fandom Wiki.
- **Curated, Custom & Dynamic Theme Engine**: Choose from handcrafted themes (Classic Light, AMOLED Dark, Forest Glass, Rose Gold, Desert Sand, Matcha Latte, etc.), build custom themes, or use **Dynamic (Combo)** to extract color palettes directly from surfer and board artwork.
- **Typography Engine**: Integrated Google Fonts library with curated font pairings (`Display`, `Sans`, `Serif`, `Gaming`, `Handwriting`), custom Google Font imports, and per-theme typography overrides.
- **Meta Stats & Fallback Engine**: Live integration with score (RPPM) and coin (CPM) databases. Automatically matches exact crew runs and falls back to crew-independent baseline stats with clear `Crew Independent` badges.
- **100% WYSIWYG High-Res Export**: Generates crisp high-DPI PNG downloads using `modern-screenshot` (`domToPng`) from an isolated 1:1 offscreen mount with embedded font CSS.

### 💰 Coin & Score Farming Meta
- **Live Wiki Data Synchronization**: Connects to Fandom Wiki modules (`Module:CoinFarmingData` and `Module:ScoreFarmingData`) and parses them into searchable, sortable tables on desktop and card lists on mobile.
- **Outdated Stats Indicators**: Flags combos marked as `outdated = true` with an interactive warning tooltip.
- **Accurate Mathematical Formulas**: Calculates **Coins Per Minute (CPM)** and **Run Points Per Minute (RPPM)** normalized by surfer/board levels, secret stars, global bonus percentage, and run duration speed ramps.
- **Interactive Calculators**: Compute run CPM/RPPM, expected coins or scores, and expected run durations.
- **Lua Code Generator**: Produces clean, formatted Lua table entries ready to paste directly into Wiki Data Modules.

### ⚡ Upgrade Cost Calculator
- **Multi-Item Resource Planner**: Calculate the exact **Coins**, **Surfer Tokens**, and **Board Tokens** needed across levels 1–20, including remaining tokens needed after accounting for tokens you already own.

### ⚙️ Settings, Caching & Themes
- **Light & Dark Themes**: Full light and dark mode support (defaults to Dark Mode) with persistent preferences.
- **Granular Storage & Cache Management**: Toggle caching globally or selectively clear **Session Data** (`sessionStorage` for Fandom Lua tables), **Local Data** (`localStorage` for registry, perks, card settings, custom themes, and fonts), and **Image Cache** (`IndexedDB` base64 wiki portraits).

### 🌐 Localization
- Built with internationalization architecture (`i18next`), currently configured for **English (EN)**.

---

## 📑 Application Navigation

1. **Hub / Dashboard (`/`)**: Quick access to Farming Calculators, Upgrade Costs, and Combo Cards.
2. **Farming Calculators (`/farming`)**:
   - **How it Works**: Deep dive into game mechanics, math formulas, RPPM/CPM normalization, and multipliers.
   - **Coin Farming**: Track, analyze, and filter coin farming combinations.
   - **Score Farming**: Track, analyze, and filter high-score farming combinations.
   - **How to Contribute**: Run guidelines for submitting data to wiki maintainers.
3. **Upgrade Costs (`/upgrade`)**: Compute coin and token requirements for surfer and board level progressions.
4. **Combo Cards (`/combo-cards`)**: Design, customize, and export combo profile cards.
5. **Settings & Info (`/settings`, `/credits`, `/about`, `/privacy`, `/terms`)**: Appearance & cache controls, contributor credits, and legal pages.

---

## 🛠️ Contributor / Developer Mode

Contributor (Developer) Mode provides advanced calculation forms, developer math details, and Lua code generators designed for Wiki maintainers.
- **To Unlock / Toggle**: Open the **Credits** page (linked in the footer) and tap the **Code (`</>`) icon** next to the **Developer** heading **5 times** in quick succession.
- **Features Unlocked**:
  - Reveals the **Add & Update Data** forms, `outdated = true` toggle, and **Lua Code Generator** in the **Coin Farming** and **Score Farming** tabs (clicking table rows also pre-fills the generator).
  - Reveals the **Generator Math (Developer)** sections in the **How it Works** tab.

---

## 💻 Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite
- **Routing**: React Router (`react-router-dom`)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (`motion/react`)
- **Card Exporting**: `modern-screenshot`
- **Wikitext Parser**: `wtf_wikipedia`
- **Color Extraction**: `node-vibrant`
- **Client Storage**: `idb-keyval` (IndexedDB), `localStorage`, `sessionStorage`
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
- [User:Tracker0Zero/ComboRegistry](https://subway-surfer-city.fandom.com/wiki/User:Tracker0Zero/ComboRegistry)
- [Coin Farming Meta](https://subway-surfer-city.fandom.com/wiki/Coin_Farming_Meta)
- [Score Farming Meta](https://subway-surfer-city.fandom.com/wiki/Score_Farming_Meta)

---

## 🤝 Contributing
For submitting game data, please follow the guidelines in the **How to Contribute** tab or reach out to `TrackerZero` on Discord or `Zae_Simpson` on the Subway Surfers City Fandom Wiki Message Wall.
