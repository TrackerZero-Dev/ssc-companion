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
  crew1?: string;
  crew2?: string;
  crew3?: string;
  avg_cpm: number;
  runs: number;
  outdated?: boolean;
}

function stripLuaComments(content: string): string {
  // Remove multi-line comments: --[[ ... ]] or --[=[ ... ]=]
  let clean = content.replace(/--\[=*\[[\s\S]*?\]=*\]/g, '');
  // Remove single-line comments: -- ... until line end
  clean = clean.replace(/--[^\r\n]*/g, '');
  return clean;
}

export function parseCoinData(luaContent: string): CoinData[] {
  const cleanContent = stripLuaComments(luaContent);
  const blockRegex = /\{([^}]+)\}/g;
  const results: CoinData[] = [];
  let match;

  while ((match = blockRegex.exec(cleanContent)) !== null) {
    const block = match[1];
    const surferMatch = block.match(/surfer\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const boardMatch = block.match(/board\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew1Match = block.match(/crew1\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew2Match = block.match(/crew2\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew3Match = block.match(/crew3\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const avgCpmMatch = block.match(/avg_cpm\s*=\s*(\d+)/i);
    const runsMatch = block.match(/runs\s*=\s*(\d+)/i);
    const outdatedMatch = block.match(/outdated\s*=\s*(true|1|"true")/i);

    if (surferMatch && boardMatch && avgCpmMatch && runsMatch) {
      results.push({
        surfer: surferMatch[1].replace(/^"|"$/g, '').trim(),
        board: boardMatch[1].replace(/^"|"$/g, '').trim(),
        crew1: crew1Match ? crew1Match[1].replace(/^"|"$/g, '').trim() : undefined,
        crew2: crew2Match ? crew2Match[1].replace(/^"|"$/g, '').trim() : undefined,
        crew3: crew3Match ? crew3Match[1].replace(/^"|"$/g, '').trim() : undefined,
        avg_cpm: parseInt(avgCpmMatch[1], 10),
        runs: parseInt(runsMatch[1], 10),
        outdated: outdatedMatch ? true : false
      });
    }
  }
  return results;
}

export interface ScoreData {
  surfer: string;
  board: string;
  crew1?: string;
  crew2?: string;
  crew3?: string;
  avg_rppm: number;
  runs: number;
  outdated?: boolean;
}

export function parseScoreData(luaContent: string): ScoreData[] {
  const cleanContent = stripLuaComments(luaContent);
  const blockRegex = /\{([^}]+)\}/g;
  const results: ScoreData[] = [];
  let match;

  while ((match = blockRegex.exec(cleanContent)) !== null) {
    const block = match[1];
    const surferMatch = block.match(/surfer\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const boardMatch = block.match(/board\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew1Match = block.match(/crew1\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew2Match = block.match(/crew2\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const crew3Match = block.match(/crew3\s*=\s*"?([^",\n\r]+?)"?\s*(?:,|$)/i);
    const avgRppmMatch = block.match(/avg_rppm\s*=\s*(\d+)/i);
    const runsMatch = block.match(/runs\s*=\s*(\d+)/i);
    const outdatedMatch = block.match(/outdated\s*=\s*(true|1|"true")/i);

    if (surferMatch && boardMatch && avgRppmMatch && runsMatch) {
      results.push({
        surfer: surferMatch[1].replace(/^"|"$/g, '').trim(),
        board: boardMatch[1].replace(/^"|"$/g, '').trim(),
        crew1: crew1Match ? crew1Match[1].replace(/^"|"$/g, '').trim() : undefined,
        crew2: crew2Match ? crew2Match[1].replace(/^"|"$/g, '').trim() : undefined,
        crew3: crew3Match ? crew3Match[1].replace(/^"|"$/g, '').trim() : undefined,
        avg_rppm: parseInt(avgRppmMatch[1], 10),
        runs: parseInt(runsMatch[1], 10),
        outdated: outdatedMatch ? true : false
      });
    }
  }
  return results;
}
