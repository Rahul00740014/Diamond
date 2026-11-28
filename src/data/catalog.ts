import { CurrencyCode, DiamondPackage, GameTitle, PaymentMethod, SocialProvider } from '../types/topup';

export const GAMES: GameTitle[] = [
  {
    id: 'free-fire',
    name: 'Free Fire',
    publisher: 'Garena International',
    currencyName: 'Diamonds',
    uidLabel: 'Player ID',
    uidPlaceholder: 'Enter player ID (e.g. 2481904512)',
    demoUid: '2481904512',
    regions: ['Global', 'Asia-Pacific', 'MENA', 'LATAM', 'Europe'],
    uidHelpText: 'Open Free Fire, tap your profile banner in the top-left corner, and copy the numeric UID beneath your nickname.',
  },
  {
    id: 'mobile-legends',
    name: 'Mobile Legends',
    publisher: 'Moonton',
    currencyName: 'Diamonds',
    uidLabel: 'User ID',
    uidPlaceholder: 'Enter User ID (e.g. 582019482)',
    demoUid: '582019482',
    regions: ['Global', 'Southeast Asia', 'North America', 'Europe'],
    uidHelpText: 'Tap your avatar in the top-left of the lobby screen to view your 9-digit User ID and Server Zone.',
  },
  {
    id: 'valorant',
    name: 'Valorant',
    publisher: 'Riot Games',
    currencyName: 'VP',
    uidLabel: 'Riot ID',
    uidPlaceholder: 'Enter Riot ID (e.g. Vexel#8841)',
    demoUid: 'Vexel#8841',
    regions: ['NA', 'EU', 'APAC', 'KR', 'LATAM'],
    uidHelpText: 'Hover over your player card in the right-hand friends panel to view your Riot ID and #Tag.',
  },
  {
    id: 'pubg-mobile',
    name: 'PUBG Mobile',
    publisher: 'Krafton',
    currencyName: 'UC',
    uidLabel: 'Character ID',
    uidPlaceholder: 'Enter Character ID (e.g. 5192840193)',
    demoUid: '5192840193',
    regions: ['Global', 'KR/JP', 'Middle East', 'Europe'],
    uidHelpText: 'Tap your profile icon in the top-right lobby corner; your numeric ID appears directly above your avatar frame.',
  },
];

export const DIAMOND_PACKAGES: DiamondPackage[] = [
  {
    id: 'pack-100',
    category: 'diamonds',
    name: '100 Diamonds',
    baseAmount: 100,
    bonusAmount: 10,
    priceUsd: 0.99,
    tier: 1,
    subtitle: 'Starter crystal pouch',
  },
  {
    id: 'pack-310',
    category: 'diamonds',
    name: '310 Diamonds',
    baseAmount: 310,
    bonusAmount: 31,
    priceUsd: 2.99,
    tier: 2,
    subtitle: 'Quick pass top-up',
  },
  {
    id: 'pack-520',
    category: 'diamonds',
    name: '520 Diamonds',
    baseAmount: 520,
    bonusAmount: 52,
    priceUsd: 4.99,
    tag: 'Most Popular',
    tier: 3,
    subtitle: 'Standard seasonal pack',
  },
  {
    id: 'pack-1060',
    category: 'diamonds',
    name: '1,060 Diamonds',
    baseAmount: 1060,
    bonusAmount: 106,
    priceUsd: 9.99,
    tag: 'Best Value',
    tier: 4,
    subtitle: 'Ideal for bundle unlocks',
  },
  {
    id: 'pack-2180',
    category: 'diamonds',
    name: '2,180 Diamonds',
    baseAmount: 2180,
    bonusAmount: 218,
    priceUsd: 19.99,
    tier: 5,
    subtitle: 'Vault reserve chest',
  },
  {
    id: 'pack-5600',
    category: 'diamonds',
    name: '5,600 Diamonds',
    baseAmount: 5600,
    bonusAmount: 560,
    priceUsd: 49.99,
    tag: 'Max Bonus',
    tier: 6,
    subtitle: 'Grand collector treasury',
  },
  {
    id: 'mem-weekly',
    category: 'memberships',
    name: 'Weekly Membership',
    baseAmount: 450,
    bonusAmount: 190,
    priceUsd: 1.99,
    tag: '7-Day Pass',
    tier: 3,
    subtitle: 'Daily claim + instant 100 bonus',
  },
  {
    id: 'mem-monthly',
    category: 'memberships',
    name: 'Monthly Membership',
    baseAmount: 2600,
    bonusAmount: 800,
    priceUsd: 9.49,
    tag: '30-Day Pass',
    tier: 5,
    subtitle: 'Daily claim + VIP badge privileges',
  },
  {
    id: 'bundle-pass',
    category: 'bundles',
    name: 'Season Elite Pass',
    baseAmount: 650,
    bonusAmount: 150,
    priceUsd: 5.99,
    tag: 'Seasonal',
    tier: 4,
    subtitle: 'Unlocks 50 tiers & exclusive emblem',
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'card',
    name: 'Credit / Debit Card',
    detail: 'Visa, Mastercard, Amex',
    feeLabel: 'No fee',
  },
  {
    id: 'gpay',
    name: 'Google Pay / Apple Pay',
    detail: 'One-tap express checkout',
    feeLabel: 'No fee',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    detail: 'Protected digital wallet',
    feeLabel: 'No fee',
  },
  {
    id: 'razer',
    name: 'Razer Gold',
    detail: 'Direct gaming pin wallet',
    feeLabel: '+2% Loyalty',
  },
];

export const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  INR: { symbol: '₹', rate: 84.5, label: 'INR (₹)' },
};

export const SOCIAL_PROVIDERS: { id: SocialProvider; label: string; demoName: string; demoUid: string }[] = [
  { id: 'facebook', label: 'Facebook', demoName: 'KaelVortex_FF', demoUid: '3910482710' },
  { id: 'google', label: 'Google', demoName: 'NovaStrike_99', demoUid: '2481904512' },
  { id: 'apple', label: 'Apple', demoName: 'ApexRonin', demoUid: '8142095531' },
  { id: 'vk', label: 'VK', demoName: 'FrostByte_VK', demoUid: '6091847234' },
];

export const DEMO_NICKNAMES: Record<string, string> = {
  '2481904512': 'NovaStrike_99',
  '582019482': 'AetherBlade',
  'Vexel#8841': 'Vexel',
  '5192840193': 'GhostRecon_X',
  '3910482710': 'KaelVortex_FF',
  '8142095531': 'ApexRonin',
  '6091847234': 'FrostByte_VK',
};

export function formatPrice(priceUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = priceUsd * cfg.rate;
  if (currency === 'INR') {
    return `${cfg.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  return `${cfg.symbol}${converted.toFixed(2)}`;
}
