export interface Perk {
  name: string;
  description: string;
  statLabel?: string;
  levels?: string[];
}

export interface EntityDetails {
  name: string;
  image: string;
  perks: Perk[];
}

export async function fetchCategoryMembers(category: string): Promise<string[]> {
  try {
    const url = `https://subway-surfer-city.fandom.com/api.php?action=query&list=categorymembers&cmtitle=Category:${category}&cmlimit=500&format=json&origin=*`;
    const response = await fetch(url);
    const data = await response.json();
    return data.query?.categorymembers?.map((cm: any) => cm.title) || [];
  } catch (e) {
    console.error(`Failed to fetch category ${category}:`, e);
    return [];
  }
}

export async function fetchPageWikitext(title: string): Promise<string> {
  try {
    const url = `https://subway-surfer-city.fandom.com/api.php?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&format=json&origin=*`;
    const response = await fetch(url);
    const data = await response.json();
    return data.parse?.wikitext?.['*'] || '';
  } catch (e) {
    console.error(`Failed to fetch wikitext for ${title}:`, e);
    return '';
  }
}

export function extractImageFilename(wikitext: string): string | null {
  // Looks for |Image = File:Name.png or | Image = Name.png
  const match = wikitext.match(/\|\s*Image\s*=\s*(?:File:)?([^|\n]+)/i);
  if (match) {
    return match[1].trim();
  }
  return null;
}

export function parsePerks(wikitext: string): Perk[] {
  const perks: Perk[] = [];
  // Regex to match {{Perk ... }} blocks
  // Note: Wikitext templates can be nested or have multiple lines, so we match from {{Perk to the next }}
  // (simplified regex, assuming standard formatting like the example)
  const perkBlocks = wikitext.match(/\{\{Perk[\s\S]*?\}\}/gi);
  
  if (perkBlocks) {
    for (const block of perkBlocks) {
      const nameMatch = block.match(/\|\s*name\s*=\s*([^|\n]+)/i);
      const descMatch = block.match(/\|\s*description\s*=\s*([^|\n]+)/i);
      const statLabelMatch = block.match(/\|\s*stat_label\s*=\s*([^|\n]+)/i);
      
      const name = nameMatch ? nameMatch[1].trim() : 'Unknown Perk';
      const description = descMatch ? descMatch[1].trim() : '';
      const statLabel = statLabelMatch ? statLabelMatch[1].trim() : undefined;
      
      const levels: string[] = [];
      for (let i = 1; i <= 10; i++) {
        const lvMatch = block.match(new RegExp(`\\|\\s*lv${i}\\s*=\\s*([^|\\n}]+)`, 'i'));
        if (lvMatch) {
          levels.push(lvMatch[1].trim());
        }
      }
      
      perks.push({
        name,
        description,
        statLabel,
        levels: levels.length > 0 ? levels : undefined
      });
    }
  }
  return perks;
}

export async function fetchEntityDetails(name: string): Promise<EntityDetails | null> {
  const wikitext = await fetchPageWikitext(name);
  if (!wikitext) return null;
  
  const perks = parsePerks(wikitext);
  const imageFilename = extractImageFilename(wikitext);
  let image = '';
  
  if (imageFilename) {
    image = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(imageFilename)}`;
  }
  
  return {
    name,
    image,
    perks
  };
}


export interface RegistryEntity {
  name: string;
  image: string;
  portrait?: string;
}

export interface ComboRegistry {
  surfers: RegistryEntity[];
  boards: RegistryEntity[];
}

export async function fetchComboRegistry(): Promise<ComboRegistry> {
  try {
    const wikitext = await fetchPageWikitext('User:Tracker0Zero/ComboRegistry');
    const registry: ComboRegistry = { surfers: [], boards: [] };
    
    let currentSection = '';
    const lines = wikitext.split('\n');
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed === '<pre>' || trimmed === '</pre>') continue;
      
      if (trimmed.startsWith('== Surfers ==') || trimmed.startsWith('==Surfers==')) {
        currentSection = 'surfers';
        continue;
      } else if (trimmed.startsWith('== Boards ==') || trimmed.startsWith('==Boards==')) {
        currentSection = 'boards';
        continue;
      }
      
      if (currentSection && trimmed.includes('|')) {
        const parts = trimmed.split('|').map(p => p.trim());
        const name = parts[0];
        const image = parts[1];
        const portrait = parts.length > 2 ? parts[2] : undefined;
        
        if (name && image) {
          if (currentSection === 'surfers') {
            registry.surfers.push({ name, image, portrait });
          } else if (currentSection === 'boards') {
            registry.boards.push({ name, image, portrait });
          }
        }
      }
    }
    return registry;
  } catch (e) {
    console.error("Failed to fetch combo registry:", e);
    return { surfers: [], boards: [] };
  }
}

export async function fetchEntityPerks(name: string): Promise<Perk[]> {
  const wikitext = await fetchPageWikitext(name);
  if (!wikitext) return [];
  return parsePerks(wikitext);
}
