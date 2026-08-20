export interface Perk {
  name: string;
  description: string;
  progression?: string;
}

export interface ItemInsight {
  id: string;
  name: string;
  tagline: string;
  description: string;
  perks: Perk[];
  tips: string[];
}

export const surfers: Record<string, ItemInsight> = {
  yutani: {
    id: 'yutani',
    name: 'Yutani',
    tagline: 'The Ultimate All-Rounder',
    description: 'Considered the best overall surfer in the game, excelling in scoring, coin farming, and versatility.',
    perks: [
      {
        name: 'Resourceful',
        description: 'Get a random Power-Up while running. (Note: Only generates 2X Coins & Magnet).',
        progression: '1,000m → 850m → 700m → 550m → 440m'
      },
      {
        name: 'Powered Backups',
        description: 'Get an extra Board when running with a power-up active.',
        progression: '800m → 600m → 500m → 400m'
      },
      {
        name: 'All Juiced Up',
        description: 'Power-Ups last twice as long. (Bubblegum = 30s, 2X Coin/Magnet = 20s. Battery is unaffected).'
      }
    ],
    tips: [
      'Maintain an infinite board loop by waiting 1-2 seconds before activating a new extra board.',
      'Avoid crashing your board to sustain the loop.',
      'Pairs effectively with almost any hoverboard.'
    ]
  }
};

export const boards: Record<string, ItemInsight> = {
  subSurfClassic: {
    id: 'subSurfClassic',
    name: 'Sub Surf Classic',
    tagline: 'The Scoring King',
    description: 'The premier scoring board, universally effective for all surfers. Simple requirement: collect coins for huge score boosts.',
    perks: [
      {
        name: 'Score Attack',
        description: 'Get bonus score when picking up coins while riding this board.',
        progression: '1 → 2 → 3 → 4 → 5 → 7 → 9 → 11 → 13 → 15'
      }
    ],
    tips: [
      'Best paired with surfers who can quickly generate 2X Coin power-ups and instantly recharge Board Energy.'
    ]
  },
  pouncer: {
    id: 'pouncer',
    name: 'Pouncer',
    tagline: 'The Farming Machine',
    description: 'The strongest coin farming board, rewarding high skill and precise hurdle interactions.',
    perks: [
      {
        name: 'Hurdle Hopper',
        description: 'Get extra coins by jumping over or sliding under hurdles while riding this board.',
        progression: '2 → 4 → 6 → 8 → 10 → 12 → 14 → 16 → 18 → 20'
      }
    ],
    tips: [
      'Max upgrade yields 20 coins per hurdle.',
      'With a 2X Coins power-up, this doubles to 40 coins per hurdle.',
      'The Bubblegum power-up allows you to jump over all types of hurdles effortlessly.'
    ]
  }
};

export interface ComboInsight {
  id: string;
  surferId: string;
  boardId: string;
  type: 'Scoring' | 'Coin Farming' | 'Fun';
  tier: string;
  stats?: { avg_rppm?: number; avg_cpm?: number; runs?: number };
  synergy: string;
}

export const combos: ComboInsight[] = [
  {
    id: 'yutani-sub-surf-classic',
    surferId: 'yutani',
    boardId: 'subSurfClassic',
    type: 'Scoring',
    tier: 'Top 1 Scoring',
    stats: { avg_rppm: 7611, runs: 1 },
    synergy: 'Yutani\'s "Resourceful" perk automatically generates 2X Coins and Magnets, perfectly fueling the Sub Surf Classic\'s "Score Attack". Her ability to extend power-up duration and generate extra boards ensures maximum uptime for massive, uninterrupted scoring.',
  },
  {
    id: 'yutani-pouncer',
    surferId: 'yutani',
    boardId: 'pouncer',
    type: 'Coin Farming',
    tier: 'Top 1 Farming',
    stats: { avg_cpm: 837, runs: 3 },
    synergy: 'Pouncer awards coins for every hurdle interaction. Yutani\'s extended 2X Coins power-up doubles this yield to an incredible 40 coins per hurdle. Her constant board generation keeps you safe while aggressively navigating obstacles.',
  }
];
