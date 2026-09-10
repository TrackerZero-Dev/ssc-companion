import { getLocalCache, setLocalCache, getSessionCache, setSessionCache, CACHE_KEYS, TTL_24H } from './cacheUtils';
import wtf from 'wtf_wikipedia';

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

export function parsePerks(wikitext: string): Perk[] {
  const perks: Perk[] = [];
  
  const doc = wtf(wikitext);
  const templates = doc.templates();
  
  // Filter for templates that are named 'perk' (wtf_wikipedia lowercases template names)
  const perkTemplates = templates.filter(t => (t.json() as any)?.template === 'perk');
  
  for (const tmpl of perkTemplates) {
    const data = tmpl.json() as Record<string, string | number | undefined>;
    
    const name = data.name ? String(data.name).trim() : 'Unknown Perk';
    const description = data.description ? String(data.description).trim() : '';
    const statLabel = data.stat_label ? String(data.stat_label).trim() : undefined;
    
    const levels: string[] = [];
    for (let i = 1; i <= 10; i++) {
      const lvKey = `lv${i}`;
      if (data[lvKey] !== undefined && data[lvKey] !== null) {
        levels.push(String(data[lvKey]).trim());
      }
    }
    
    perks.push({
      name,
      description,
      statLabel,
      levels: levels.length > 0 ? levels : undefined
    });
  }
  
  return perks;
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
    const cacheKey = 'combo_registry';
    const cached = getLocalCache<ComboRegistry>(cacheKey, TTL_24H);
    if (cached) {
      // Return cached immediately, but maybe we should trigger a background fetch?
      // User asked for "localStorage, 24h", so strictly returning cached is fine.
      return cached;
    }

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

    setLocalCache('combo_registry', registry);
    return registry;
  } catch (e) {
    console.error("Failed to fetch combo registry:", e);
    return { surfers: [], boards: [] };
  }
}

export async function fetchEntityPerks(name: string): Promise<Perk[]> {
  const cacheKey = `combo_perks_${name}`;
  const cached = getLocalCache<Perk[]>(cacheKey, TTL_24H);
  if (cached) return cached;

  const wikitext = await fetchPageWikitext(name);
  if (!wikitext) return [];

  const perks = parsePerks(wikitext);
  setLocalCache(cacheKey, perks);
  return perks;
}

export interface DisabledCrewPerk {
  surfer: string;
  perkName: string;
}

export const KNOWN_DISABLED_CREW_PERKS: DisabledCrewPerk[] = [
  { surfer: 'Billy', perkName: 'Double Bass' },
  { surfer: 'Tricky', perkName: 'Money Bags' },
  { surfer: 'V3ct0r', perkName: 'R4nd0m P0w3r-Up G3n3rat0r' },
  { surfer: 'Prince K', perkName: 'Golden Opportunity' },
  { surfer: 'Lucy', perkName: 'Spooky Blessing' },
  { surfer: 'Ninja One', perkName: 'Like a Ghost' },
  { surfer: 'Lilah', perkName: 'Mirror Lens' },
  { surfer: 'Monique', perkName: 'Energy to Go' }
];

export function parseDisabledCrewPerks(wikitext: string): DisabledCrewPerk[] {
  if (!wikitext) return [];

  try {
    const doc = wtf(wikitext);
    const section = doc.sections().find(s =>
      s.title().toLowerCase().includes('disabled crew perks')
    );

    if (!section) return [];

    const tables = section.tables() as any[];
    if (!tables || !Array.isArray(tables) || tables.length === 0) return [];

    const table = tables[0];
    const rows = (table.keyValue ? table.keyValue() : []) as Record<string, string>[];

    const results: DisabledCrewPerk[] = [];
    for (const row of rows) {
      const surfer = (row['Surfer'] || Object.values(row)[0] || '').trim();
      const perk = (row['Disabled Perk'] || Object.values(row)[1] || '').trim();

      if (surfer && perk) {
        results.push({
          surfer,
          perkName: perk
        });
      }
    }

    return results;
  } catch (err) {
    console.warn('wtf_wikipedia failed to parse disabled crew perks table:', err);
    return [];
  }
}

export async function fetchDisabledCrewPerks(): Promise<DisabledCrewPerk[]> {
  const cached = getSessionCache<DisabledCrewPerk[]>(CACHE_KEYS.DISABLED_CREW_PERKS);
  if (cached && Array.isArray(cached) && cached.length > 0) {
    return cached;
  }

  try {
    const wikitext = await fetchPageWikitext('Crew_Perks');
    const parsed = parseDisabledCrewPerks(wikitext);
    const finalData = parsed.length > 0 ? parsed : KNOWN_DISABLED_CREW_PERKS;

    setSessionCache(CACHE_KEYS.DISABLED_CREW_PERKS, finalData);
    return finalData;
  } catch (e) {
    console.error('Failed to fetch disabled crew perks from wiki:', e);
    return KNOWN_DISABLED_CREW_PERKS;
  }
}
