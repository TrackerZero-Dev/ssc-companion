import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app.title": "SSC Companion",
      "tabs.info": "How it Works",
      "tabs.coin": "Coin Farming",
      "tabs.score": "Score Farming",
      "tabs.upgrade": "Upgrade Costs",
      "tabs.contribute": "How to Contribute",
      
      "contribute.title": "How to Contribute Data",
      "contribute.intro": "Help expand our database by submitting your farming runs! Follow these guidelines to ensure data accuracy.",
      "contribute.rules_title": "Run Requirements",
      "contribute.rule1": "Run Duration: Must be 20+ minutes to normalize variance.",
      "contribute.rule2": "Abilities: Recommended to have max abilities combo.",
      "contribute.rule3": "Levels: Surfer level must be >= 14, Board level at least >= 15 (Recommended >= 17, if >= 19 Perfect).",
      "contribute.priority_title": "Priority Combos",
      "contribute.priority_desc": "We recommend contributing data for unlisted or new surfer/board combinations first to help expand the database.",
      "contribute.data_title": "Required Data",
      "contribute.data_desc": "When submitting a run, please provide:",
      "contribute.critical_title": "Critical Note",
      "contribute.critical_desc": "Please provide 100% accurate data only. Corrupted or estimated data throws off the averages for everyone.",
      "contribute.contact_title": "Where to submit?",
      "contribute.contact_desc": "You can submit your data by messaging any of the following maintainers on the Fandom Wiki:",
      "contribute.thanks": "Advance thanks for your contribution to the community!",
      
      "info.score.title": "How it works & calculating your expected score",
      "info.score.rppm_title": "What is RPPM?",
      "info.score.rppm_desc": "RPPM stands for Raw Points Per Minute. It is our standardized metric for scoring power. Scoring in this game is affected by many variables: your surfer level, board level, global bonus percentage, secret star spawns, and the game's speed ramp. By converting all runs into RPPM, we strip away these 'boosts' to see the true scoring potential of a specific surfer/board combo.",
      "info.score.mechanics_title": "Game Mechanics: Speed Factor & Secret Stars",
      "info.score.mechanics_desc_1": "Speed Factor: The game progressively speeds up over time. This means you cover more distance per second the longer you survive, increasing passive points generation. Our calculations factor in this speed ramp based on your run duration.",
      "info.score.mechanics_desc_2": "Secret Stars: Each collected star gives a temporary score multiplier (+1 for roughly 1.5 minutes). We calculate an 'Effective Star Multiplier' by determining how much of your run was spent under this temporary boost, averaging it out across your total duration.",
      "info.score.strategy_title": "Strategies & Methods",
      "info.score.strategy_desc": "Because of the Speed Factor and Secret Stars, your score scales exponentially on longer runs. To maximize your score, prioritize survival above all else. Ensure your Surfer and Board are leveled to 20 for maximum Base Multipliers, and equip the highest Global Bonus possible before starting.",
      "info.score.expected_title": "How to calculate your Expected Score & Duration",
      "info.score.expected_desc": "Expected Score ≈ RPPM × (Base Multiplier + Effective Star Multiplier) × Global Bonus × Duration × Speed Factor",
      
      "info.coin.title": "How it works & calculating your expected coins",
      "info.coin.cpm_title": "What is CPM?",
      "info.coin.cpm_desc": "We use CPM (Coins Per Minute) to normalize our data. By dividing total coins by run duration, we eliminate the advantage of playing 'longer' runs. This allows us to compare any surfer and board fairly, independent of the run's length.",
      "info.coin.strategy_title": "Strategies & Methods",
      "info.coin.strategy_desc": "To maximize coin farming, the goal is to find the highest CPM combination. Since coin spawn patterns do not scale exponentially with speed like points do, longer runs are not strictly better for coins. Focus on consistent runs using characters and boards with coin-magnet abilities, double-coin multipliers, or jetpack extensions.",
      "info.coin.expected_title": "Calculating your Expected Coins",
      "info.coin.expected_desc": "Expected Coins = (Your Run Duration in Minutes) × (CPM from the table)",
      
      "table.surfer": "Surfer",
      "table.board": "Board",
      "table.crew": "Crew",
      "table.avg_cpm": "Avg CPM",
      "table.avg_rppm": "Avg RPPM",
      "table.runs": "Runs",
      "table.combo_card": "Combo Card",
      "table.loading": "Loading data from Fandom...",
      "table.error": "Failed to load data.",
      
      "viewer.calc.coin.cpm_title": "Calculate Run CPM",
      "viewer.calc.coin.exp_title": "Calculate Expected Coins",
      "viewer.calc.coin.dur_title": "Calculate Expected Duration",
      "viewer.calc.coin.duration": "Run Duration (Mins)",
      "viewer.calc.coin.coins": "Total Coins",
      "viewer.calc.coin.target_coins": "Target Coins",
      "viewer.calc.coin.cpm": "CPM",
      "viewer.calc.coin.result_cpm": "Resulting CPM:",
      "viewer.calc.coin.result_exp": "Expected Coins:",
      "viewer.calc.coin.result_dur": "Expected Duration:",

      "viewer.calc.score.rppm_title": "Calculate Run RPPM",
      "viewer.calc.score.exp_title": "Calculate Expected Score",
      "viewer.calc.score.dur_title": "Calculate Expected Duration",
      
      "viewer.calc.score.surfer_lvl": "Surfer Level",
      "viewer.calc.score.board_lvl": "Board Level",
      "viewer.calc.score.stars": "Stars Collected",
      "viewer.calc.score.avg_stars": "Expected Avg Star Multiplier",
      "viewer.calc.score.duration": "Duration (Mins)",
      "viewer.calc.score.global_bonus": "Global Bonus %",
      "viewer.calc.score.score": "Score",
      "viewer.calc.score.rppm": "Target RPPM",
      
      "viewer.calc.score.result_rppm": "Resulting RPPM:",
      "viewer.calc.score.result_exp": "Expected Score:",
      "viewer.calc.score.result_dur": "Expected Duration:",

      "mode.developer_unlocked": "Developer Mode Unlocked!",
      
      "calc.score.title": "Score Data Code Generator",
      "calc.score.import": "1. Import Existing Code",
      "calc.score.parse": "Parse",
      "calc.score.stats": "2. Current Base Stats",
      "calc.score.add_run": "3. Add a New Run",
      "calc.score.surfer_lvl": "Surfer Level (1-20)",
      "calc.score.board_lvl": "Board Level (1-20)",
      "calc.score.stars": "Stars Collected",
      "calc.score.duration": "Run Duration (Mins)",
      "calc.score.global_bonus": "Global Bonus %",
      "calc.score.final_score": "Final Score",
      "calc.score.calculate": "Add & Update Data",
      "calc.score.lua": "4. Updated Lua Code",
      "calc.score.copy": "Copy to Clipboard",
      
      "calc.coin.title": "Coin Data Code Generator",
      "calc.coin.import": "1. Import Existing Code",
      "calc.coin.parse": "Parse",
      "calc.coin.stats": "2. Current Base Stats",
      "calc.coin.add_run": "3. Add a New Run",
      "calc.coin.duration": "Run Duration (Mins)",
      "calc.coin.coins": "Coins Collected",
      "calc.coin.calculate": "Add & Update Data",
      "calc.coin.lua": "4. Updated Lua Code",
      "calc.coin.copy": "Copy to Clipboard",
      "btn.gototop": "Go to Top",

      "upgrade.surfer.title": "Surfer Upgrade",
      "upgrade.board.title": "Board Upgrade",
      "upgrade.current_level": "Current Level",
      "upgrade.target_level": "Target Level",
      "upgrade.total_coins": "Total Coins",
      "upgrade.total_surfer_tokens": "Total Surfer Tokens",
      "upgrade.total_board_tokens": "Total Board Tokens",
      "upgrade.current_tokens": "Current Tokens",
      "upgrade.tokens_needed": "Tokens Needed",
      "upgrade.add_surfer": "Add Surfer",
      "upgrade.add_board": "Add Board",
      "upgrade.remove": "Remove",
      "upgrade.grand_total": "Grand Total"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
