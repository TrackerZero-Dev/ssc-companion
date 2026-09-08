import { Vibrant } from 'node-vibrant/browser';
import { fetchBase64Image, resolveWikiImageUrl } from './imageUtils';
import { CardTheme } from '../lib/themes';

export type AutoThemeMode = 'vibrant' | 'dark-neon' | 'clean-light' | 'surfer-focus' | 'board-focus';

export interface ExtractedColorSet {
  darkPrimary: string;
  darkSecondary: string;
  vibrant: string;
  secondary: string;
  accentLight: string;
  textLight: string;
  textDark: string;
  lightPrimary: string;
  lightSecondary: string;
  swatches: string[];
}

const colorSetCache = new Map<string, ExtractedColorSet>();

// Color math helpers
function clamp(num: number, min = 0, max = 255): number {
  return Math.max(min, Math.min(max, num));
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean.split('').map(c => c + c).join('');
  }
  const val = parseInt(clean, 16);
  if (isNaN(val)) return { r: 30, g: 30, b: 40 };
  return {
    r: (val >> 16) & 255,
    g: (val >> 8) & 255,
    b: val & 255,
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => clamp(Math.round(x)).toString(16).padStart(2, '0')).join('');
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360;
  s /= 100;
  l /= 100;
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return { r: r * 255, g: g * 255, b: b * 255 };
}

/**
 * Creates an intelligent rich deep tone harmonized with the vibrant hue
 * rather than muddy dark gray.
 */
function createRichDarkTone(vibrantHex: string, lightness = 10): string {
  const { r, g, b } = hexToRgb(vibrantHex);
  const { h, s } = rgbToHsl(r, g, b);
  // Cap saturation for deep tone so it's not neon dark, but tinted
  const adjustedS = Math.min(s, 45);
  const darkRgb = hslToRgb(h, adjustedS, lightness);
  return rgbToHex(darkRgb.r, darkRgb.g, darkRgb.b);
}

/**
 * Creates a soft pastel tone for light mode cards.
 */
function createSoftLightTone(vibrantHex: string): string {
  const { r, g, b } = hexToRgb(vibrantHex);
  const { h, s } = rgbToHsl(r, g, b);
  const lightRgb = hslToRgb(h, Math.min(s, 35), 94);
  return rgbToHex(lightRgb.r, lightRgb.g, lightRgb.b);
}

/**
 * Offscreen Canvas pixel sampler to find true character signature colors
 * and filter out alpha transparency / gray artifacts.
 */
function extractCanvasSignatureColors(img: HTMLImageElement): { vibrant: string; swatches: string[] } {
  try {
    const canvas = document.createElement('canvas');
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { vibrant: '#3b82f6', swatches: [] };

    ctx.drawImage(img, 0, 0, size, size);
    const imgData = ctx.getImageData(0, 0, size, size).data;

    // Bucket pixels by hue
    const buckets: { count: number; totalS: number; r: number; g: number; b: number }[] = Array.from({ length: 12 }, () => ({
      count: 0,
      totalS: 0,
      r: 0,
      g: 0,
      b: 0,
    }));

    const rawSwatches: string[] = [];

    for (let i = 0; i < imgData.length; i += 16) {
      const a = imgData[i + 3];
      if (a < 50) continue; // Skip transparency

      const r = imgData[i];
      const g = imgData[i + 1];
      const b = imgData[i + 2];

      const { h, s, l } = rgbToHsl(r, g, b);

      // Skip near black, near white, or completely washed-out grays
      if (l < 12 || l > 92 || s < 18) continue;

      const bucketIdx = Math.floor(h / 30) % 12;
      const bkt = buckets[bucketIdx];
      bkt.count += 1;
      bkt.totalS += s;
      bkt.r += r;
      bkt.g += g;
      bkt.b += b;
    }

    // Rank buckets by chromatic prominence (count * avg saturation)
    const validBuckets = buckets
      .filter(b => b.count > 4)
      .map(b => {
        const avgR = b.r / b.count;
        const avgG = b.g / b.count;
        const avgB = b.b / b.count;
        const avgS = b.totalS / b.count;
        const hex = rgbToHex(avgR, avgG, avgB);
        return { hex, score: b.count * (avgS / 100), s: avgS };
      })
      .sort((a, b) => b.score - a.score);

    validBuckets.forEach(v => {
      if (!rawSwatches.includes(v.hex)) rawSwatches.push(v.hex);
    });

    const topVibrant = validBuckets[0]?.hex || '#3b82f6';
    return { vibrant: topVibrant, swatches: rawSwatches.slice(0, 8) };
  } catch (err) {
    console.warn('Canvas pixel sampling skipped:', err);
    return { vibrant: '#3b82f6', swatches: [] };
  }
}

/**
 * Extracts raw color palette swatches from an image URL or data URL.
 * Employs in-memory caching to ensure instant subsequent retrievals.
 */
export async function extractColorSet(imageUrl: string): Promise<ExtractedColorSet | null> {
  if (!imageUrl) return null;

  if (colorSetCache.has(imageUrl)) {
    return colorSetCache.get(imageUrl)!;
  }

  try {
    let base64 = imageUrl;
    if (!base64.startsWith('data:')) {
      base64 = await fetchBase64Image(imageUrl);
    }

    let imgSource: HTMLImageElement | string = base64;
    let decodedImg: HTMLImageElement | null = null;

    if (base64.startsWith('data:')) {
      const img = new Image();
      img.src = base64;
      if (img.decode) {
        await img.decode();
      } else {
        await new Promise((resolve, reject) => {
          img.onload = () => resolve(null);
          img.onerror = reject;
        });
      }
      imgSource = img;
      decodedImg = img;
    } else {
      const directUrl = await resolveWikiImageUrl(imageUrl);
      imgSource = directUrl;
    }

    // Extract swatches with Vibrant
    const palette = await Vibrant.from(imgSource).getPalette();

    // Secondary extraction with offscreen canvas for true chromatic signature
    let canvasVibrant = '';
    let canvasSwatches: string[] = [];
    if (decodedImg) {
      const canvasRes = extractCanvasSignatureColors(decodedImg);
      canvasVibrant = canvasRes.vibrant;
      canvasSwatches = canvasRes.swatches;
    }

    const vibrant =
      canvasVibrant ||
      palette.Vibrant?.hex ||
      palette.DarkVibrant?.hex ||
      palette.LightVibrant?.hex ||
      '#3b82f6';

    const secondary =
      palette.LightVibrant?.hex ||
      palette.Muted?.hex ||
      palette.DarkVibrant?.hex ||
      canvasSwatches[1] ||
      '#6366f1';

    // Build smart non-muddy darks
    const darkPrimary = createRichDarkTone(vibrant, 11);
    const darkSecondary = createRichDarkTone(secondary, 7);

    // Build soft pastels for light mode
    const lightPrimary = createSoftLightTone(vibrant);
    const lightSecondary = createSoftLightTone(secondary);

    const accentLight = palette.LightVibrant?.hex || vibrant || '#38bdf8';
    const textLight = '#f8fafc';
    const textDark = '#0f172a';

    // Combine distinct swatches
    const swatchSet = new Set<string>();
    [
      vibrant,
      secondary,
      palette.DarkVibrant?.hex,
      palette.LightVibrant?.hex,
      palette.Muted?.hex,
      palette.DarkMuted?.hex,
      ...canvasSwatches,
    ].forEach(c => {
      if (c && typeof c === 'string') swatchSet.add(c.toLowerCase());
    });

    const colorSet: ExtractedColorSet = {
      darkPrimary,
      darkSecondary,
      vibrant,
      secondary,
      accentLight,
      textLight,
      textDark,
      lightPrimary,
      lightSecondary,
      swatches: Array.from(swatchSet).slice(0, 8),
    };

    colorSetCache.set(imageUrl, colorSet);
    return colorSet;
  } catch (err) {
    console.warn("Failed to extract colors from image:", err);
    return null;
  }
}

/**
 * Combines colors extracted from both surfer and board images into a chosen auto-theme style.
 */
export function createComboThemePalette(
  surferColors: ExtractedColorSet | null,
  boardColors: ExtractedColorSet | null,
  mode: AutoThemeMode = 'vibrant'
): Partial<CardTheme> {
  const primarySet = surferColors || boardColors;
  const secondarySet = boardColors || surferColors;

  // Fallback if no images are loaded yet
  if (!primarySet && !secondarySet) {
    return {
      background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
      cardBg: 'rgba(255, 255, 255, 0.08)',
      borderColor: 'rgba(255, 255, 255, 0.2)',
      color: '#ffffff',
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  const sVibrant = surferColors?.vibrant || boardColors?.vibrant || '#6366f1';
  const bVibrant = boardColors?.vibrant || surferColors?.secondary || '#ec4899';

  const sDark = surferColors?.darkPrimary || boardColors?.darkPrimary || '#0f172a';
  const bDark = boardColors?.darkPrimary || surferColors?.darkSecondary || '#090d16';

  const sLight = surferColors?.lightPrimary || '#f8fafc';
  const bLight = boardColors?.lightPrimary || '#f1f5f9';

  const sAccent = surferColors?.accentLight || surferColors?.vibrant || '#38bdf8';
  const bAccent = boardColors?.accentLight || boardColors?.vibrant || '#f43f5e';

  // 1. VIBRANT DUOTONE: High-energy, colorful trading-card aesthetic
  if (mode === 'vibrant') {
    return {
      background: `linear-gradient(135deg, ${sVibrant} 0%, ${bVibrant} 100%)`,
      cardBg: 'rgba(15, 23, 42, 0.65)',
      borderColor: 'rgba(255, 255, 255, 0.35)',
      color: '#ffffff',
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // 2. DARK NEON / AMOLED: Sleek, high-contrast dark with glowing character accents
  if (mode === 'dark-neon') {
    return {
      background: `linear-gradient(145deg, ${sDark} 0%, #08090d 60%, ${bDark} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.05)',
      borderColor: `${sAccent}60`,
      color: '#f8fafc',
      fontFamily: "'Space Grotesk', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap",
    };
  }

  // 3. CLEAN LIGHT: Fresh, crisp pastel background with dark high-contrast text
  if (mode === 'clean-light') {
    return {
      background: `linear-gradient(135deg, ${sLight} 0%, ${bLight} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.85)',
      borderColor: `${sVibrant}30`,
      color: '#0f172a',
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // 4. SURFER SOLO: Harmonized purely around Surfer's signature colors
  if (mode === 'surfer-focus') {
    return {
      background: `linear-gradient(135deg, ${sVibrant} 0%, ${sDark} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.1)',
      borderColor: `${sAccent}50`,
      color: '#ffffff',
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // 5. BOARD SOLO: Harmonized purely around Board's signature colors
  if (mode === 'board-focus') {
    return {
      background: `linear-gradient(135deg, ${bVibrant} 0%, ${bDark} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.1)',
      borderColor: `${bAccent}50`,
      color: '#ffffff',
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // Default fallback
  return {
    background: `linear-gradient(135deg, ${sDark} 0%, ${bDark} 100%)`,
    cardBg: 'rgba(255, 255, 255, 0.08)',
    borderColor: `${sAccent}40`,
    color: '#ffffff',
    fontFamily: "'Outfit', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
  };
}

/**
 * Backward compatibility helper for single-image theme extraction.
 */
export async function extractThemePalette(imageUrl: string): Promise<Partial<CardTheme> | null> {
  const colorSet = await extractColorSet(imageUrl);
  if (!colorSet) return null;
  return createComboThemePalette(colorSet, null, 'vibrant');
}
