# SSC Farming Data Manager

**SSC Farming Data Manager** is a specialized web application designed for the *Subway Surfers City* Fandom Wiki community. It serves as a visualizer and a code generator to manage, calculate, and update the farming meta data (both for Coins and Scores). 

The app allows contributors to effortlessly input raw data from their runs, reverse-engineer game formulas (like RPPM and CPM), update existing averages, and generate the Lua code required for the Fandom Wiki's Data Modules.

## 🌟 Features

- **Live Data Fetching**: Directly fetches existing Lua code from the Fandom Wiki (`Module:CoinFarmingData` and `Module:ScoreFarmingData`) and parses it into a user-friendly UI.
- **Accurate Mathematical Formulas**: Uses reverse-engineered game formulas to calculate precise CPM (Coins Per Minute) and RPPM (Run Points Per Minute).
- **Automated Data Averages**: Automatically groups runs by Surfer and Board combinations, updating the average RPPM/CPM based on new inputs.
- **Lua Code Generator**: Instantly generates valid Lua module code reflecting the updated data averages, ready to be copied and pasted onto the Wiki.
- **Dark/Light Theme**: Sleek UI with theme persistence built-in, defaulting to Dark Mode.
- **Hidden Contributor Mode**: An unlockable mode with advanced calculation forms designed strictly for wiki data maintainers.
- **Responsive Design**: Built with a mobile-first approach ensuring it works smoothly on all screen sizes.

## 📑 Application Tabs

1. **How it Works**  
   Provides detailed explanations of the math behind the formulas used in the game. Explains RPPM (Run Points Per Minute) and CPM (Coins Per Minute), how they normalize data, and how a user can calculate their expected final score/coins based on their stats.

2. **Coin Farming**  
   Visualizes the Coin Farming Meta. Displays existing base stats for different Surfer and Board combinations. (When in Contributor Mode: allows adding new run data like Duration and Coins Collected to calculate and update averages).

3. **Score Farming**  
   Visualizes the Score Farming Meta. Displays the existing base stats for combinations. (When in Contributor Mode: allows adding new run data like Surfer Level, Board Level, Stars, Duration, Global Bonus, and Final Score to precisely calculate base RPPM).

4. **How to Contribute**  
   Guidelines for community members who want to submit their farming runs. Details the minimum run requirements (duration, levels, abilities), the exact data needed, and the Wiki maintainers to contact for data submission.

## 🛠️ Contributor Mode

Contributor Mode is a hidden functionality aimed at Wiki maintainers. 
- **To Unlock**: Tap the header/title 5 times in quick succession.
- **Features Unlocked**: Reveals the "Add & Update Data" calculation forms inside the Coin Farming and Score Farming tabs, along with the Lua Code Generator.

## 💻 Tech Stack

- **React 19** - UI Framework
- **Vite** - Build Tool
- **Tailwind CSS 4** - Styling
- **Lucide React** - Icons
- **i18next** - Localization/Internationalization
- **Framer Motion** - Animations
- **TypeScript** - Type safety

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (if applicable) or download the source code.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:3000`.

### Building for Production
To create an optimized production build:
```bash
npm run build
```
This will generate the built assets in the `dist` directory. You can preview the production build using:
```bash
npm run preview
```

## 🌐 Fandom Modules Integrated
- [Module:CoinFarmingData](https://subway-surfer-city.fandom.com/wiki/Module:CoinFarmingData)
- [Module:ScoreFarmingData](https://subway-surfer-city.fandom.com/wiki/Module:ScoreFarmingData)
- [Coin Farming Meta](https://subway-surfer-city.fandom.com/wiki/Coin_Farming_Meta)
- [Score Farming Meta](https://subway-surfer-city.fandom.com/wiki/Score_Farming_Meta)

## 🤝 Contributing
For submitting game data, please follow the instructions in the **How to Contribute** tab of the application. Contact `Tracker0Zero` or `Zae_Simpson` on the Fandom Wiki Message Walls.
