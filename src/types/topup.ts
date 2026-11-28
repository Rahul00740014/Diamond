export type GameId = 'free-fire' | 'valorant' | 'mobile-legends' | 'pubg-mobile';

export type PackageCategory = 'all' | 'diamonds' | 'memberships' | 'bundles';

export type CurrencyCode = 'USD' | 'EUR' | 'INR';

export type SocialProvider = 'facebook' | 'google' | 'apple' | 'vk';

export interface GameTitle {
  id: GameId;
  name: string;
  publisher: string;
  currencyName: string;
  uidLabel: string;
  uidPlaceholder: string;
  demoUid: string;
  regions: string[];
  uidHelpText: string;
}

export interface PlayerAccount {
  uid: string;
  nickname: string;
  region: string;
  gameId: GameId;
  level: number;
  currentBalance: number;
  authMethod: 'uid' | SocialProvider;
}

export interface DiamondPackage {
  id: string;
  category: Exclude<PackageCategory, 'all'>;
  name: string;
  baseAmount: number;
  bonusAmount: number;
  priceUsd: number;
  tag?: string;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  subtitle: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  detail: string;
  feeLabel: string;
}

export interface OrderReceipt {
  orderId: string;
  createdAt: string;
  player: PlayerAccount;
  pkg: DiamondPackage;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  extraBonus: number;
  totalChargedUsd: number;
  currency: CurrencyCode;
  status: 'Delivered';
}
