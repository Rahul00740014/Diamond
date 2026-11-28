import React, { useState } from 'react';
import { ArrowUpRight, Check, CreditCard, Loader2, Shield, Tag } from 'lucide-react';
import { CURRENCY_CONFIG, DIAMOND_PACKAGES, PAYMENT_METHODS, formatPrice } from '../data/catalog';
import {
  CurrencyCode,
  DiamondPackage,
  GameTitle,
  PackageCategory,
  PaymentMethod,
  PlayerAccount,
} from '../types/topup';
import { DiamondIllustration } from './BrandArtwork';

interface TopUpCatalogProps {
  selectedGame: GameTitle;
  player: PlayerAccount | null;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onRequestLoginFocus: () => void;
  onCompleteOrder: (params: {
    pkg: DiamondPackage;
    paymentMethod: PaymentMethod;
    promoCode?: string;
    extraBonus: number;
  }) => void;
}

const CATEGORIES: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'diamonds', label: 'Diamond Packs' },
  { id: 'memberships', label: 'Memberships' },
  { id: 'bundles', label: 'Bundles' },
];

export const TopUpCatalog: React.FC<TopUpCatalogProps> = ({
  selectedGame,
  player,
  currency,
  onCurrencyChange,
  onRequestLoginFocus,
  onCompleteOrder,
}) => {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('all');
  const [selectedPkgId, setSelectedPkgId] = useState<string>('pack-1060');
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('card');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const filteredPackages = DIAMOND_PACKAGES.filter(
    (pkg) => activeCategory === 'all' || pkg.category === activeCategory
  );

  const selectedPkg =
    DIAMOND_PACKAGES.find((p) => p.id === selectedPkgId) || DIAMOND_PACKAGES[0];
  const selectedPayment =
    PAYMENT_METHODS.find((m) => m.id === selectedPaymentId) || PAYMENT_METHODS[0];

  const extraBonus = appliedPromo === 'PRISM10' ? Math.round(selectedPkg.baseAmount * 0.1) : 0;
  const totalDiamonds = selectedPkg.baseAmount + selectedPkg.bonusAmount + extraBonus;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a promo code (try PRISM10).');
      return;
    }
    if (code === 'PRISM10') {
      setAppliedPromo('PRISM10');
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError('Code not recognized. Try PRISM10 for +10% bonus.');
    }
  };

  const handlePurchase = () => {
    if (!player) {
      onRequestLoginFocus();
      return;
    }

    setIsProcessing(true);
    window.setTimeout(() => {
      onCompleteOrder({
        pkg: selectedPkg,
        paymentMethod: selectedPayment,
        promoCode: appliedPromo || undefined,
        extraBonus,
      });
      setIsProcessing(false);
    }, 550);
  };

  return (
    <section id="topup-catalog" className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header + Filter & Currency Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-700 mb-1.5">
              {selectedGame.name} · Official Storefront
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Select {selectedGame.currencyName} Package
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Category Filter Segmented Control */}
            <div
              className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto"
              role="tablist"
              aria-label="Package categories"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Currency Switcher */}
            <select
              aria-label="Display currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="h-9 px-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-violet-600 cursor-pointer"
            >
              {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                <option key={code} value={code}>
                  {CURRENCY_CONFIG[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 12-Column Storefront Layout: 8-Col Product Grid + 4-Col Sticky Checkout Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Product Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredPackages.map((pkg) => {
              const isSelected = pkg.id === selectedPkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl bg-white p-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 flex flex-col justify-between ${
                    isSelected
                      ? 'ring-2 ring-violet-600 shadow-md shadow-violet-950/5'
                      : 'border border-slate-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Neutral Product Artwork Container */}
                    <div className="relative h-32 rounded-xl bg-slate-100/90 flex items-center justify-center mb-4 overflow-hidden">
                      <DiamondIllustration
                        tier={pkg.tier}
                        className="w-24 h-20 transition-transform duration-200 group-hover:scale-105"
                      />
                      {isSelected && (
                        <span
                          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-sm"
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      )}
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                      <span className="truncate">{pkg.subtitle}</span>
                      {pkg.tag && (
                        <span className="font-semibold text-violet-700 whitespace-nowrap shrink-0">
                          {pkg.tag}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-base font-bold text-slate-900 tabular-nums">
                      {pkg.name}
                    </h3>
                  </div>

                  {/* Price & Bonus Baseline */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-sky-700 tabular-nums">
                      +{pkg.bonusAmount.toLocaleString('en-US')} Bonus
                    </span>
                    <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatPrice(pkg.priceUsd, currency)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Contiguous Purchase Module */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Order Summary
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Instant automated delivery upon payment
              </p>
            </div>

            {/* Recipient Verification Status */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">Recipient Account</span>
                {player ? (
                  <span className="text-xs font-semibold text-emerald-700">Verified</span>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestLoginFocus}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700 cursor-pointer"
                  >
                    <span>Login Required</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              {player ? (
                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 truncate">
                    {player.nickname}
                  </span>
                  <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                    UID {player.uid}
                  </span>
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-600">
                  Verify your {selectedGame.uidLabel} above before completing checkout.
                </p>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Payment Method</span>
                <CreditCard className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                {PAYMENT_METHODS.map((method) => {
                  const active = method.id === selectedPayment.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedPaymentId(method.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        active
                          ? 'border-violet-600 bg-violet-50/40 ring-1 ring-violet-600'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {method.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {method.detail}
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-slate-600 whitespace-nowrap shrink-0">
                        {method.feeLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Promo Code Input */}
            <div>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError(null);
                    }}
                    placeholder="Promo code (PRISM10)"
                    aria-label="Promo code"
                    className="w-full h-10 pl-8 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans focus:bg-white focus:outline-none focus:border-violet-600"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 h-10 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {appliedPromo && (
                <p className="mt-1.5 text-xs font-medium text-emerald-700">
                  Code {appliedPromo} applied: +{extraBonus.toLocaleString('en-US')} extra {selectedGame.currencyName}
                </p>
              )}
              {promoError && (
                <p className="mt-1.5 text-xs text-rose-600">{promoError}</p>
              )}
            </div>

            {/* Itemized Totals */}
            <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Selected Pack</span>
                <span className="font-medium text-slate-900">{selectedPkg.name}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Total {selectedGame.currencyName}</span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  {totalDiamonds.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-100">
                <span className="text-sm font-semibold text-slate-900">Total Due</span>
                <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {formatPrice(selectedPkg.priceUsd, currency)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePurchase}
              disabled={isProcessing}
              className="w-full h-12 px-5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.99] disabled:opacity-70 text-white font-semibold text-sm shadow-sm shadow-violet-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Processing Top-Up...</span>
                </>
              ) : player ? (
                <span>Complete Top-Up · {formatPrice(selectedPkg.priceUsd, currency)}</span>
              ) : (
                <span>Verify Player ID to Continue</span>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <Shield className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>256-bit TLS encrypted · Official direct partner</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
