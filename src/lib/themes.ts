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
  isDynamic?: boolean;
  dynamicSource?: 'surfer' | 'board';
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
    id: 'dynamic-combo',
    name: 'Dynamic (Combo)',
    background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
    cardBg: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.2)',
    color: '#ffffff',
    fontFamily: "'Outfit', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
    isDynamic: true,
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
    id: 'matcha-latte',
    name: 'Matcha Latte',
    background: 'linear-gradient(135deg, #e4e9d8 0%, #cbd5b1 100%)',
    cardBg: 'rgba(255,255,255,0.4)',
    borderColor: 'rgba(139,158,111,0.3)',
    color: '#3f4f34',
    fontFamily: "'Outfit', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&display=swap",
  },
  {
    id: 'lavender-haze',
    name: 'Lavender Haze',
    background: 'linear-gradient(135deg, #ece9f6 0%, #d5cdec 100%)',
    cardBg: 'rgba(255,255,255,0.5)',
    borderColor: 'rgba(150,135,188,0.3)',
    color: '#4a3e66',
    fontFamily: "'Lora', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600&display=swap",
  },
  {
    id: 'slate-gray',
    name: 'Slate Gray',
    background: 'linear-gradient(135deg, #d8dee3 0%, #b3c0cb 100%)',
    cardBg: 'rgba(255,255,255,0.35)',
    borderColor: 'rgba(102,119,136,0.25)',
    color: '#2d3748',
    fontFamily: "'Inter', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap",
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    background: 'linear-gradient(135deg, #ecd6cc 0%, #d89f87 100%)',
    cardBg: 'rgba(255,255,255,0.4)',
    borderColor: 'rgba(165,85,55,0.3)',
    color: '#5c3222',
    fontFamily: "'Playfair Display', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600&display=swap",
  },
  {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    background: 'linear-gradient(135deg, #0b132b 0%, #1c2541 100%)',
    cardBg: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(91,123,166,0.3)',
    color: '#e2e8f0',
    fontFamily: "'Montserrat', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600&display=swap",
  },
  {
    id: 'deep-jade',
    name: 'Deep Jade',
    background: 'linear-gradient(135deg, #0f382e 0%, #061c16 100%)',
    cardBg: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(138,196,176,0.15)',
    color: '#d1eae1',
    fontFamily: "'Syne', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700&display=swap",
  },
  {
    id: 'cafe-mocha',
    name: 'Cafe Mocha',
    background: 'linear-gradient(135deg, #3e2723 0%, #1f1411 100%)',
    cardBg: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(215,204,200,0.15)',
    color: '#d7ccc8',
    fontFamily: "'Merriweather', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap",
  },
  {
    id: 'midnight-plum',
    name: 'Midnight Plum',
    background: 'linear-gradient(135deg, #311b33 0%, #1a0f1c 100%)',
    cardBg: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(230,200,225,0.15)',
    color: '#e6c8e1',
    fontFamily: "'Playfair Display', serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600&display=swap",
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    background: 'linear-gradient(135deg, #e5b277 0%, #c46c3b 100%)',
    cardBg: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.35)',
    color: '#3d1c04',
    fontFamily: "'Outfit', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
  },
  {
    id: 'velvet-indigo',
    name: 'Velvet Indigo',
    background: 'linear-gradient(135deg, #282c3f 0%, #121420 100%)',
    cardBg: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(160,170,210,0.15)',
    color: '#cdd3ee',
    fontFamily: "'Space Grotesk', sans-serif",
    fontUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600&display=swap",
  }
];

export const GOOGLE_FONTS = [
  { name: 'Default (System)', family: 'inherit', url: '' },
  { name: 'Inter', family: "'Inter', sans-serif", url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" },
  { name: 'Roboto', family: "'Roboto', sans-serif", url: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" },
  { name: 'Outfit', family: "'Outfit', sans-serif", url: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" },
  { name: 'Montserrat', family: "'Montserrat', sans-serif", url: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" },
  { name: 'Poppins', family: "'Poppins', sans-serif", url: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" },
  { name: 'Playfair Display', family: "'Playfair Display', serif", url: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" },
  { name: 'Lora', family: "'Lora', serif", url: "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&display=swap" },
  { name: 'Merriweather', family: "'Merriweather', serif", url: "https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap" },
  { name: 'Space Grotesk', family: "'Space Grotesk', sans-serif", url: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" },
  { name: 'Bricolage Grotesque', family: "'Bricolage Grotesque', sans-serif", url: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&display=swap" },
  { name: 'Cinzel', family: "'Cinzel', serif", url: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap" },
  { name: 'DM Serif Display', family: "'DM Serif Display', serif", url: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" },
  { name: 'Caveat', family: "'Caveat', cursive", url: "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&display=swap" },
  { name: 'Syne', family: "'Syne', sans-serif", url: "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700&display=swap" },
];
