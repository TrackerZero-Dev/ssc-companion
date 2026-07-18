export async function fetchFandomData(moduleName: string) {
  const url = `https://subway-surfer-city.fandom.com/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&titles=${moduleName}&format=json&origin=*`;
  const response = await fetch(url);
  const data = await response.json();
  const pages = data.query.pages;
  const pageId = Object.keys(pages)[0];
  if (pageId === "-1") throw new Error("Module not found");
  return pages[pageId].revisions[0].slots.main["*"];
}

export interface CoinData {
  surfer: string;
  board: string;
  avg_cpm: number;
  runs: number;
}

export function parseCoinData(luaContent: string): CoinData[] {
  const regex = /\{\s*surfer\s*=\s*"?([^",\s][^",]*?)"?,\s*board\s*=\s*"?([^",\s][^",]*?)"?,\s*avg_cpm\s*=\s*(\d+),\s*runs\s*=\s*(\d+)\s*\}/g;
  const results: CoinData[] = [];
  let match;
  while ((match = regex.exec(luaContent)) !== null) {
    results.push({
      surfer: match[1].replace(/^"|"$/g, '').trim(),
      board: match[2].replace(/^"|"$/g, '').trim(),
      avg_cpm: parseInt(match[3], 10),
      runs: parseInt(match[4], 10)
    });
  }
  return results;
}

export interface ScoreData {
  surfer: string;
  board: string;
  avg_rppm: number;
  runs: number;
}

export function parseScoreData(luaContent: string): ScoreData[] {
  const regex = /\{\s*surfer\s*=\s*"?([^",\s][^",]*?)"?,\s*board\s*=\s*"?([^",\s][^",]*?)"?,\s*avg_rppm\s*=\s*(\d+),\s*runs\s*=\s*(\d+)\s*\}/g;
  const results: ScoreData[] = [];
  let match;
  while ((match = regex.exec(luaContent)) !== null) {
    results.push({
      surfer: match[1].replace(/^"|"$/g, '').trim(),
      board: match[2].replace(/^"|"$/g, '').trim(),
      avg_rppm: parseInt(match[3], 10),
      runs: parseInt(match[4], 10)
    });
  }
  return results;
}
