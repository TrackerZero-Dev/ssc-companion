import { Vibrant } from 'node-vibrant/browser';
import { fetchBase64Image, resolveWikiImageUrl } from './imageUtils';
import { CardTheme } from '../lib/themes';

export interface ExtractedColorSet {
  darkPrimary: string;
  darkSecondary: string;
  vibrant: string;
  accentLight: string;
  textLight: string;
}

const colorSetCache = new Map<string, ExtractedColorSet>();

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
    } else {
      const directUrl = await resolveWikiImageUrl(imageUrl);
      imgSource = directUrl;
    }

    const palette = await Vibrant.from(imgSource).getPalette();

    const darkPrimary = palette.DarkVibrant?.hex || palette.Vibrant?.hex || palette.DarkMuted?.hex || '#1e1e24';
    const darkSecondary = palette.DarkMuted?.hex || palette.Muted?.hex || '#121216';
    const vibrant = palette.Vibrant?.hex || darkPrimary;
    const accentLight = palette.LightVibrant?.hex || palette.Vibrant?.hex || '#ffffff';
    const textLight = palette.LightMuted?.hex || palette.LightVibrant?.hex || '#f0f0f5';

    const colorSet: ExtractedColorSet = {
      darkPrimary,
      darkSecondary,
      vibrant,
      accentLight,
      textLight
    };

    colorSetCache.set(imageUrl, colorSet);
    return colorSet;
  } catch (err) {
    console.warn("Failed to extract colors from image:", err);
    return null;
  }
}

/**
 * Combines colors extracted from both surfer and board images into a single cohesive dynamic theme.
 * If both are available, blends the surfer's primary mood into the board's primary tone.
 */
export function createComboThemePalette(
  surferColors: ExtractedColorSet | null,
  boardColors: ExtractedColorSet | null
): Partial<CardTheme> {
  // If both surfer and board palettes are available
  if (surferColors && boardColors) {
    let endGradient = boardColors.darkPrimary;
    // If the two dark colors are nearly identical, use the board's darkSecondary for gradient depth
    if (endGradient.toLowerCase() === surferColors.darkPrimary.toLowerCase()) {
      endGradient = boardColors.darkSecondary || '#0f172a';
    }

    const accentLight = boardColors.accentLight || surferColors.accentLight || '#ffffff';
    const textLight = surferColors.textLight || boardColors.textLight || '#f0f0f5';

    return {
      background: `linear-gradient(135deg, ${surferColors.darkPrimary} 0%, ${endGradient} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.08)',
      borderColor: `${accentLight}40`,
      color: textLight,
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // If only surfer is available
  if (surferColors) {
    return {
      background: `linear-gradient(135deg, ${surferColors.darkPrimary} 0%, ${surferColors.darkSecondary} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.08)',
      borderColor: `${surferColors.accentLight}40`,
      color: surferColors.textLight,
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // If only board is available
  if (boardColors) {
    return {
      background: `linear-gradient(135deg, ${boardColors.darkPrimary} 0%, ${boardColors.darkSecondary} 100%)`,
      cardBg: 'rgba(255, 255, 255, 0.08)',
      borderColor: `${boardColors.accentLight}40`,
      color: boardColors.textLight,
      fontFamily: "'Outfit', sans-serif",
      fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    };
  }

  // Default elegant modern fallback
  return {
    background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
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
  return createComboThemePalette(colorSet, null);
}
