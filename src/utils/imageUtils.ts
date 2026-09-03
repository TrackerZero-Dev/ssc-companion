export async function fetchBase64Image(url: string): Promise<string> {
  if (!url) return '';
  try {
    let finalUrl = url;
    // Fandom Wiki Special:FilePath resolving
    const match = url.match(/Special:FilePath\/([^?]+)/);
    if (match) {
      const filename = match[1];
      const apiRes = await fetch(`https://subway-surfer-city.fandom.com/api.php?action=query&titles=File:${filename}&prop=imageinfo&iiprop=url&format=json&origin=*`);
      const data = await apiRes.json();
      const pages = data.query?.pages;
      if (pages) {
        const firstPage = Object.values(pages)[0] as any;
        if (firstPage?.imageinfo?.[0]?.url) {
          finalUrl = firstPage.imageinfo[0].url;
        }
      }
    }
    
    const res = await fetch(finalUrl, { referrerPolicy: 'no-referrer' });
    const blob = await res.blob();
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.error("Failed to fetch image as base64:", e);
    return url; // fallback to original url if fetch fails
  }
}
