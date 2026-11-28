export interface FontItem {
  name: string;
  family: string;
  url: string;
  category?: 'Display' | 'Sans' | 'Serif' | 'Handwriting' | 'Gaming' | 'Custom';
  isCustom?: boolean;
}

export const CURATED_FONTS: FontItem[] = [
  // System
  { name: 'Default (System)', family: 'inherit', url: '', category: 'Sans' },

  // Display & Gaming / Energetic
  { name: 'Bebas Neue', family: "'Bebas Neue', sans-serif", url: "https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap", category: 'Display' },
  { name: 'Righteous', family: "'Righteous', sans-serif", url: "https://fonts.googleapis.com/css2?family=Righteous&display=swap", category: 'Gaming' },
  { name: 'Russo One', family: "'Russo One', sans-serif", url: "https://fonts.googleapis.com/css2?family=Russo+One&display=swap", category: 'Gaming' },
  { name: 'Bangers', family: "'Bangers', cursive", url: "https://fonts.googleapis.com/css2?family=Bangers&display=swap", category: 'Display' },
  { name: 'Press Start 2P', family: "'Press Start 2P', monospace", url: "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap", category: 'Gaming' },
  { name: 'Orbitron', family: "'Orbitron', sans-serif", url: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&display=swap", category: 'Gaming' },
  { name: 'Audiowide', family: "'Audiowide', cursive", url: "https://fonts.googleapis.com/css2?family=Audiowide&display=swap", category: 'Gaming' },
  { name: 'Chakra Petch', family: "'Chakra Petch', sans-serif", url: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap", category: 'Gaming' },
  { name: 'Fredoka', family: "'Fredoka', sans-serif", url: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&display=swap", category: 'Display' },
  { name: 'Anton', family: "'Anton', sans-serif", url: "https://fonts.googleapis.com/css2?family=Anton&display=swap", category: 'Display' },
  { name: 'Teko', family: "'Teko', sans-serif", url: "https://fonts.googleapis.com/css2?family=Teko:wght@500;700&display=swap", category: 'Display' },
  { name: 'Syne', family: "'Syne', sans-serif", url: "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap", category: 'Display' },
  { name: 'Bricolage Grotesque', family: "'Bricolage Grotesque', sans-serif", url: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap", category: 'Display' },
  { name: 'Space Grotesk', family: "'Space Grotesk', sans-serif", url: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap", category: 'Display' },
  { name: 'Outfit', family: "'Outfit', sans-serif", url: "https://fonts.googleapis.com/css2?family=Outfit:wght@500;700;800&display=swap", category: 'Display' },
  { name: 'Rubik', family: "'Rubik', sans-serif", url: "https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;800&display=swap", category: 'Display' },
  { name: 'Comfortaa', family: "'Comfortaa', cursive", url: "https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&display=swap", category: 'Display' },
  { name: 'Monoton', family: "'Monoton', cursive", url: "https://fonts.googleapis.com/css2?family=Monoton&display=swap", category: 'Display' },
  { name: 'Luckiest Guy', family: "'Luckiest Guy', cursive", url: "https://fonts.googleapis.com/css2?family=Luckiest+Guy&display=swap", category: 'Display' },

  // Sans-Serif / Clean & Modern
  { name: 'Inter', family: "'Inter', sans-serif", url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap", category: 'Sans' },
  { name: 'Roboto', family: "'Roboto', sans-serif", url: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap", category: 'Sans' },
  { name: 'Poppins', family: "'Poppins', sans-serif", url: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap", category: 'Sans' },
  { name: 'Montserrat', family: "'Montserrat', sans-serif", url: "https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&display=swap", category: 'Sans' },
  { name: 'Plus Jakarta Sans', family: "'Plus Jakarta Sans', sans-serif", url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap", category: 'Sans' },
  { name: 'DM Sans', family: "'DM Sans', sans-serif", url: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&display=swap", category: 'Sans' },
  { name: 'Work Sans', family: "'Work Sans', sans-serif", url: "https://fonts.googleapis.com/css2?family=Work+Sans:wght@500;700&display=swap", category: 'Sans' },
  { name: 'Nunito', family: "'Nunito', sans-serif", url: "https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap", category: 'Sans' },
  { name: 'Lexend', family: "'Lexend', sans-serif", url: "https://fonts.googleapis.com/css2?family=Lexend:wght@500;700&display=swap", category: 'Sans' },
  { name: 'Raleway', family: "'Raleway', sans-serif", url: "https://fonts.googleapis.com/css2?family=Raleway:wght@500;700;800&display=swap", category: 'Sans' },
  { name: 'Ubuntu', family: "'Ubuntu', sans-serif", url: "https://fonts.googleapis.com/css2?family=Ubuntu:wght@500;700&display=swap", category: 'Sans' },
  { name: 'Kanit', family: "'Kanit', sans-serif", url: "https://fonts.googleapis.com/css2?family=Kanit:wght@500;700&display=swap", category: 'Sans' },
  { name: 'Exo 2', family: "'Exo 2', sans-serif", url: "https://fonts.googleapis.com/css2?family=Exo+2:wght@500;700&display=swap", category: 'Sans' },

  // Serif / Luxurious & Classic
  { name: 'Playfair Display', family: "'Playfair Display', serif", url: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap", category: 'Serif' },
  { name: 'Cinzel', family: "'Cinzel', serif", url: "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&display=swap", category: 'Serif' },
  { name: 'Cinzel Decorative', family: "'Cinzel Decorative', serif", url: "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&display=swap", category: 'Serif' },
  { name: 'DM Serif Display', family: "'DM Serif Display', serif", url: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap", category: 'Serif' },
  { name: 'Lora', family: "'Lora', serif", url: "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,600&display=swap", category: 'Serif' },
  { name: 'Merriweather', family: "'Merriweather', serif", url: "https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,700;1,700&display=swap", category: 'Serif' },
  { name: 'Cormorant Garamond', family: "'Cormorant Garamond', serif", url: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&display=swap", category: 'Serif' },
  { name: 'Prata', family: "'Prata', serif", url: "https://fonts.googleapis.com/css2?family=Prata&display=swap", category: 'Serif' },
  { name: 'Bodoni Moda', family: "'Bodoni Moda', serif", url: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,600;0,6..96,700;1,6..96,600&display=swap", category: 'Serif' },
  { name: 'Abril Fatface', family: "'Abril Fatface', serif", url: "https://fonts.googleapis.com/css2?family=Abril+Fatface&display=swap", category: 'Serif' },

  // Handwriting & Script / Graffiti Vibes
  { name: 'Caveat', family: "'Caveat', cursive", url: "https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap", category: 'Handwriting' },
  { name: 'Permanent Marker', family: "'Permanent Marker', cursive", url: "https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap", category: 'Handwriting' },
  { name: 'Pacifico', family: "'Pacifico', cursive", url: "https://fonts.googleapis.com/css2?family=Pacifico&display=swap", category: 'Handwriting' },
  { name: 'Lobster', family: "'Lobster', cursive", url: "https://fonts.googleapis.com/css2?family=Lobster&display=swap", category: 'Handwriting' },
  { name: 'Satisfy', family: "'Satisfy', cursive", url: "https://fonts.googleapis.com/css2?family=Satisfy&display=swap", category: 'Handwriting' },
  { name: 'Kalam', family: "'Kalam', cursive", url: "https://fonts.googleapis.com/css2?family=Kalam:wght@700&display=swap", category: 'Handwriting' },
  { name: 'Dancing Script', family: "'Dancing Script', cursive", url: "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap", category: 'Handwriting' },
  { name: 'Shadows Into Light', family: "'Shadows Into Light', cursive", url: "https://fonts.googleapis.com/css2?family=Shadows+Into+Light&display=swap", category: 'Handwriting' },
];

export const GOOGLE_FONTS = CURATED_FONTS;

// Batch URL containing all curated Google Fonts for instant, zero-latency preview
export const BATCH_CURATED_FONTS_URL = "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Audiowide&family=Bangers&family=Bebas+Neue&family=Bodoni+Moda:ital,opsz,wght@0,6..96,600;0,6..96,700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Caveat:wght@600;700&family=Chakra+Petch:wght@500;700&family=Cinzel+Decorative:wght@700&family=Cinzel:wght@600;700;800&family=Comfortaa:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700&family=DM+Sans:wght@500;700&family=DM+Serif+Display&family=Dancing+Script:wght@700&family=Exo+2:wght@500;700&family=Fredoka:wght@500;700&family=Inter:wght@400;600;700&family=Kalam:wght@700&family=Kanit:wght@500;700&family=Lexend:wght@500;700&family=Lobster&family=Lora:ital,wght@0,600;0,700&family=Luckiest+Guy&family=Merriweather:ital,wght@0,700;1,700&family=Monoton&family=Montserrat:wght@500;700;800&family=Nunito:wght@600;700;800&family=Orbitron:wght@500;700;900&family=Outfit:wght@500;700;800&family=Pacifico&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,600;0,700;0,800&family=Plus+Jakarta+Sans:wght@500;700;800&family=Poppins:wght@400;600;700&family=Prata&family=Press+Start+2P&family=Raleway:wght@500;700;800&family=Righteous&family=Roboto:wght@400;500;700&family=Rubik:wght@500;700;800&family=Russo+One&family=Satisfy&family=Shadows+Into+Light&family=Space+Grotesk:wght@500;700&family=Syne:wght@600;700;800&family=Teko:wght@500;700&family=Ubuntu:wght@500;700&family=Work+Sans:wght@500;700&display=swap";

let isBatchLoaded = false;

/**
 * Loads all curated fonts at once via a single optimized Google Fonts stylesheet request.
 */
export function preloadAllCuratedFonts(): void {
  if (typeof document === 'undefined' || isBatchLoaded) return;
  isBatchLoaded = true;

  const elementId = 'ssc-batch-curated-fonts';
  if (document.getElementById(elementId)) return;

  const link = document.createElement('link');
  link.id = elementId;
  link.rel = 'stylesheet';
  link.crossOrigin = 'anonymous';
  link.href = BATCH_CURATED_FONTS_URL;
  document.head.appendChild(link);
}

const CUSTOM_FONTS_STORAGE_KEY = 'ssc_custom_fonts';
const fontCssCache = new Map<string, string>();

/**
 * Resolves or generates the Google Font URL from a font family name.
 */
export function getGoogleFontUrlByFamily(family?: string): string {
  if (!family || family === 'inherit') return '';
  const cleanName = family.split(',')[0].replace(/['"]/g, '').trim();
  if (!cleanName || cleanName.toLowerCase() === 'sans-serif' || cleanName.toLowerCase() === 'serif' || cleanName.toLowerCase() === 'monospace' || cleanName.toLowerCase() === 'cursive') {
    return '';
  }

  const match = CURATED_FONTS.find(f => f.family.toLowerCase() === family.toLowerCase() || f.name.toLowerCase() === cleanName.toLowerCase());
  if (match && match.url) return match.url;

  const customMatch = getSavedCustomFonts().find(f => f.family.toLowerCase() === family.toLowerCase() || f.name.toLowerCase() === cleanName.toLowerCase());
  if (customMatch && customMatch.url) return customMatch.url;

  const formattedQuery = encodeURIComponent(cleanName).replace(/%20/g, '+');
  return `https://fonts.googleapis.com/css2?family=${formattedQuery}&display=swap`;
}

/**
 * Loads custom fonts saved by the user from localStorage.
 */
export function getSavedCustomFonts(): FontItem[] {
  try {
    const raw = localStorage.getItem(CUSTOM_FONTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const curatedNames = new Set(CURATED_FONTS.map(f => f.name.toLowerCase()));

    return parsed.filter((f: any) => {
      if (!f || !f.name) return false;
      const lower = String(f.name).toLowerCase().trim();
      if (curatedNames.has(lower) || seen.has(lower)) return false;
      seen.add(lower);
      return true;
    });
  } catch (err) {
    console.warn('Failed to parse custom fonts from storage:', err);
    return [];
  }
}

/**
 * Saves a new custom font to localStorage.
 */
export function saveCustomFont(font: FontItem): void {
  try {
    const trimmedName = font.name.trim();
    const isBuiltIn = CURATED_FONTS.some(f => f.name.toLowerCase() === trimmedName.toLowerCase());
    if (isBuiltIn) return;

    const existing = getSavedCustomFonts();
    const updated = [{ ...font, name: trimmedName, isCustom: true }, ...existing.filter(f => f.name.toLowerCase() !== trimmedName.toLowerCase())];
    localStorage.setItem(CUSTOM_FONTS_STORAGE_KEY, JSON.stringify(updated.slice(0, 30)));
  } catch (err) {
    console.warn('Failed to save custom font:', err);
  }
}

/**
 * Removes a custom font from localStorage.
 */
export function deleteCustomFont(fontName: string): void {
  try {
    const existing = getSavedCustomFonts();
    const updated = existing.filter(f => f.name.toLowerCase() !== fontName.toLowerCase());
    localStorage.setItem(CUSTOM_FONTS_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to delete custom font:', err);
  }
}

/**
 * Fetches Google Font CSS rules and inlines them into a same-origin <style> element in document.head.
 */
export async function fetchAndInjectFontCss(url: string, id?: string): Promise<string> {
  if (!url || typeof document === 'undefined') return '';
  const elementId = id || `font-style-${encodeURIComponent(url).slice(0, 32)}`;

  if (document.getElementById(elementId)) {
    return fontCssCache.get(url) || '';
  }

  if (fontCssCache.has(url)) {
    const cssText = fontCssCache.get(url)!;
    const styleEl = document.createElement('style');
    styleEl.id = elementId;
    styleEl.textContent = cssText;
    document.head.appendChild(styleEl);
    return cssText;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const cssText = await res.text();
    fontCssCache.set(url, cssText);

    const styleEl = document.createElement('style');
    styleEl.id = elementId;
    styleEl.textContent = cssText;
    document.head.appendChild(styleEl);
    return cssText;
  } catch (err) {
    const link = document.createElement('link');
    link.id = elementId;
    link.rel = 'stylesheet';
    link.crossOrigin = 'anonymous';
    link.href = url;
    document.head.appendChild(link);
    return '';
  }
}

/**
 * Injects font stylesheet into the document head immediately for instant live rendering.
 */
export function injectFontStylesheet(url?: string, id?: string): void {
  if (!url || typeof document === 'undefined') return;
  const elementId = id || `font-link-${encodeURIComponent(url).slice(0, 32)}`;

  if (!document.getElementById(elementId)) {
    const link = document.createElement('link');
    link.id = elementId;
    link.rel = 'stylesheet';
    link.crossOrigin = 'anonymous';
    link.href = url;
    document.head.appendChild(link);
  }

  // Also fetch CSS in background for cache / base64 export readiness
  fetchAndInjectFontCss(url, `${elementId}-style`).catch(() => {});
}

const inlinedFontCssCache = new Map<string, string>();

/**
 * Converts a font stylesheet's font file URLs (woff2/ttf) into inline base64 data URIs.
 * This guarantees SVG foreignObject in modern-screenshot renders fonts with 100% WYSIWYG fidelity.
 */
export async function getEmbeddableFontCss(url?: string): Promise<string> {
  if (!url) return '';
  if (inlinedFontCssCache.has(url)) {
    return inlinedFontCssCache.get(url)!;
  }

  try {
    let rawCss = fontCssCache.get(url);
    if (!rawCss) {
      const res = await fetch(url);
      if (res.ok) {
        rawCss = await res.text();
        fontCssCache.set(url, rawCss);
      }
    }
    if (!rawCss) return '';

    // Regex to match url(https://fonts.gstatic.com/...)
    const fontUrlRegex = /url\((['"]?)(https:\/\/fonts\.gstatic\.com\/[^'")]+)\1\)/g;
    const matches = Array.from(rawCss.matchAll(fontUrlRegex));

    let processedCss = rawCss;

    await Promise.all(
      matches.map(async (m) => {
        const fontFileUrl = m[2];
        try {
          const res = await fetch(fontFileUrl);
          if (!res.ok) return;
          const blob = await res.blob();
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          processedCss = processedCss.split(fontFileUrl).join(base64);
        } catch (fontFetchErr) {
          console.warn('Failed to inline font file for export:', fontFileUrl, fontFetchErr);
        }
      })
    );

    inlinedFontCssCache.set(url, processedCss);
    return processedCss;
  } catch (err) {
    console.warn('Failed to generate embeddable font CSS:', err);
    return fontCssCache.get(url) || '';
  }
}

/**
 * Normalizes user input into a Google Font URL and family name, loads it, and tests rendering.
 */
export async function loadGoogleFontDynamically(
  input: string
): Promise<{ success: boolean; font?: FontItem; error?: string }> {
  const trimmed = input.trim();
  if (!trimmed) {
    return { success: false, error: 'Font name or URL cannot be empty.' };
  }

  let fontName = trimmed;
  let fontUrl = '';
  let family = '';

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsedUrl = new URL(trimmed);
      const familyParam = parsedUrl.searchParams.get('family');
      if (familyParam) {
        fontName = familyParam.split(':')[0].replace(/\+/g, ' ');
        fontUrl = trimmed;
        family = `'${fontName}', sans-serif`;
      } else {
        return { success: false, error: 'URL must be a valid Google Fonts stylesheet URL containing a "family" parameter.' };
      }
    } catch {
      return { success: false, error: 'Invalid URL provided.' };
    }
  } else {
    const cleanName = trimmed
      .split(' ')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    fontName = cleanName;
    family = `'${cleanName}', sans-serif`;
    const formattedQuery = encodeURIComponent(cleanName).replace(/%20/g, '+');
    // Using standard display=swap without restricted weights ensures compatibility with all Google Fonts
    fontUrl = `https://fonts.googleapis.com/css2?family=${formattedQuery}&display=swap`;
  }

  try {
    // 1. Verify existence against Google Fonts API endpoint
    const res = await fetch(fontUrl);
    if (!res.ok) {
      if (res.status === 400 || res.status === 404) {
        return { 
          success: false, 
          error: `Could not find "${fontName}" on Google Fonts. Please check spelling or URL.` 
        };
      }
      return { 
        success: false, 
        error: `Google Fonts returned HTTP ${res.status} when searching for "${fontName}".` 
      };
    }

    const cssText = await res.text();
    // Google Fonts returns valid CSS containing '@font-face' and 'src: url(...)' for real fonts
    if (!cssText.includes('@font-face') || !cssText.includes('src:')) {
      return { 
        success: false, 
        error: `Could not find "${fontName}" on Google Fonts. Please check spelling or URL.` 
      };
    }

    // Cache the verified CSS
    fontCssCache.set(fontUrl, cssText);

    // 2. Inject the verified stylesheet into the document
    const linkId = `custom-font-${encodeURIComponent(fontName)}`;
    injectFontStylesheet(fontUrl, linkId);

    // Give browser a brief moment to parse font definition
    await new Promise(resolve => setTimeout(resolve, 150));

    if ('fonts' in document) {
      try {
        await (document as any).fonts.load(`16px "${fontName}"`);
      } catch (fontErr) {
        console.warn('FontFace load check note:', fontErr);
      }
    }

    const fontItem: FontItem = {
      name: fontName,
      family,
      url: fontUrl,
      category: 'Custom',
      isCustom: true,
    };

    saveCustomFont(fontItem);
    return { success: true, font: fontItem };
  } catch (err: any) {
    return { success: false, error: err?.message || `Failed to verify "${fontName}" on Google Fonts.` };
  }
}
