import { getIDBCache, setIDBCache, TTL_48H } from './cacheUtils';

export async function resolveWikiImageUrl(url: string): Promise<string> {
  if (!url) return '';
  const match = url.match(/Special:FilePath\/([^?]+)/);
  if (match) {
    try {
      const filename = match[1];
      const apiRes = await fetch(`https://subway-surfer-city.fandom.com/api.php?action=query&titles=File:${filename}&prop=imageinfo&iiprop=url&format=json&origin=*`);
      const data = await apiRes.json();
      const pages = data.query?.pages;
      if (pages) {
        const firstPage = Object.values(pages)[0] as any;
        if (firstPage?.imageinfo?.[0]?.url) {
          return firstPage.imageinfo[0].url;
        }
      }
    } catch (e) {
      console.warn("Failed to resolve wiki image url:", e);
    }
  }
  return url;
}

export async function fetchBase64Image(url: string): Promise<string> {
  if (!url) return '';
  
  const cacheKey = `img_base64_${url}`;
  
  try {
    const cached = await getIDBCache<string>(cacheKey, TTL_48H);
    if (cached) return cached;
  } catch (e) {
    console.warn("Failed to read image cache", e);
  }

  try {
    const finalUrl = await resolveWikiImageUrl(url);
    const res = await fetch(finalUrl, { referrerPolicy: 'no-referrer' });
    const blob = await res.blob();
    
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    try {
      await setIDBCache(cacheKey, base64);
    } catch (e) {
      console.warn("Failed to write image cache", e);
    }

    return base64;
  } catch (e) {
    console.error("Failed to fetch image as base64:", e);
    return url; // fallback to original url if fetch fails
  }
}

