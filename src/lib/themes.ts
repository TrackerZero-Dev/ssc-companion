export interface CardTheme {
  id: string;
  name: string;
  background: string;
  cardBg: string;
  borderColor: string;
  color: string;
  fontFamily: string;
  fontUrl?: string;
  isCustom?: boolean;
}

export const PREMIUM_THEMES: CardTheme[] = [
  {
    id: 'light',
    name: 'Classic Light',
    background: '#f3f4f6', // gray-100
    cardBg: 'rgba(255,255,255,0.6)',
    borderColor: 'rgba(0,0,0,0.1)',
    color: '#111827', // gray-900
    fontFamily: 'inherit',
  },
  {
    id: 'amoled-dark',
    name: 'AMOLED Dark',
    background: '#000000',
    cardBg: 'rgba(20,20,20,0.8)',
    borderColor: 'rgba(255,255,255,0.1)',
    color: '#ffffff',
    fontFamily: 'inherit',
  },
  {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    background: 'linear-gradient(135deg, #130325 0%, #2b0b4a 100%)',
    cardBg: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
    color: '#f3e8ff',
    fontFamily: "'Space Grotesk', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap",
  },
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    background: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)',
    cardBg: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(255,255,255,0.3)',
    color: '#2d0a00',
    fontFamily: "'Outfit', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap",
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    background: 'linear-gradient(135deg, #021B79 0%, #0575E6 100%)',
    cardBg: 'rgba(0,0,0,0.3)',
    borderColor: 'rgba(255,255,255,0.15)',
    color: '#e0f2fe',
    fontFamily: "'Syne', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Syne:wght@400;700&display=swap",
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    background: '#0d0221',
    cardBg: 'rgba(13, 2, 33, 0.8)',
    borderColor: '#0ff0fc',
    color: '#0ff0fc',
    fontFamily: "'Rajdhani', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700&display=swap",
  },
  {
    id: 'forest-glass',
    name: 'Forest Glass',
    background: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    cardBg: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.15)',
    color: '#d1fae5',
    fontFamily: "'Bricolage Grotesque', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&display=swap",
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    background: 'linear-gradient(135deg, #e6d0ce 0%, #f5e3e6 100%)',
    cardBg: 'rgba(255,255,255,0.4)',
    borderColor: 'rgba(201,160,157,0.4)',
    color: '#4a3b39',
    fontFamily: "'Cinzel', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap",
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    background: '#ffffff',
    cardBg: 'rgba(0,0,0,0.02)',
    borderColor: '#000000',
    color: '#000000',
    fontFamily: "'Inter', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap",
  },
  {
    id: 'synthwave',
    name: 'Synthwave',
    background: 'linear-gradient(180deg, #2b00ff 0%, #ff007f 100%)',
    cardBg: 'rgba(0,0,0,0.5)',
    borderColor: '#00ffff',
    color: '#ffffff',
    fontFamily: "'Orbitron', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap",
  },
  {
    id: 'desert-sand',
    name: 'Desert Sand',
    background: 'linear-gradient(135deg, #d3cbb8 0%, #a69a80 100%)',
    cardBg: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(102,90,69,0.3)',
    color: '#3d3424',
    fontFamily: "'DM Serif Display', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap",
  },
  {
    id: 'aurora',
    name: 'Aurora',
    background: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
    cardBg: 'rgba(0,0,0,0.2)',
    borderColor: 'rgba(255,255,255,0.25)',
    color: '#ffffff',
    fontFamily: "'Caveat', cursive",
    fontUrl: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap",
  },
];
