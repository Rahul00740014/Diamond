import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, Loader2, ShieldCheck } from 'lucide-react';
import { DEMO_NICKNAMES, SOCIAL_PROVIDERS } from '../data/catalog';
import { CurrencyCode, GameTitle, PlayerAccount, SocialProvider } from '../types/topup';
import { formatPrice } from '../data/catalog';
import { DiamondIllustration, GameEmblem, MiniDiamondIcon, SocialProviderIcon } from './BrandArtwork';

export interface QuickDiamondTier {
  id: string;
  shells: number;
  diamonds: number;
  priceUsd: number;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
}

export const QUICK_DIAMOND_TIERS: QuickDiamondTier[] = [
  { id: 'tier-1000', shells: 500, diamonds: 1000, priceUsd: 4.99, tier: 2 },
  { id: 'tier-3000', shells: 1000, diamonds: 3000, priceUsd: 9.99, tier: 4 },
  { id: 'tier-5000', shells: 1700, diamonds: 5000, priceUsd: 16.99, tier: 5 },
  { id: 'tier-10000', shells: 2500, diamonds: 10000, priceUsd: 24.99, tier: 6 },
];

type CardStep = 'login' | 'select' | 'done';

interface PlayerLoginCardProps {
  selectedGame: GameTitle;
  player: PlayerAccount | null;
  currency: CurrencyCode;
  onLogin: (account: PlayerAccount) => void;
  onLogout: () => void;
  onQuickTopup: (tier: QuickDiamondTier) => void;
}

export const PlayerLoginCard: React.FC<PlayerLoginCardProps> = ({
  selectedGame,
  player,
  currency,
  onLogin,
  onLogout,
  onQuickTopup,
}) => {
  const [step, setStep] = useState<CardStep>(player ? 'select' : 'login');
  const [uidInput, setUidInput] = useState('');
  const [region, setRegion] = useState(selectedGame.regions[0]);
  const [showHelp, setShowHelp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTopupProcessing, setIsTopupProcessing] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<SocialProvider | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedTierId, setSelectedTierId] = useState<string>(QUICK_DIAMOND_TIERS[0].id);
  const [completedTier, setCompletedTier] = useState<QuickDiamondTier | null>(null);

  React.useEffect(() => {
    setRegion(selectedGame.regions[0]);
    setError(null);
  }, [selectedGame]);

  React.useEffect(() => {
    if (!player) {
      setStep('login');
      setCompletedTier(null);
    } else if (step === 'login') {
      setStep('select');
    }
  }, [player, step]);

  const selectedTier =
    QUICK_DIAMOND_TIERS.find((t) => t.id === selectedTierId) || QUICK_DIAMOND_TIERS[0];

  const handleUidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = uidInput.trim();

    if (!cleaned) {
      setError(`Please enter your ${selectedGame.uidLabel} to continue.`);
      return;
    }

    if (cleaned.length < 5) {
      setError(`${selectedGame.uidLabel} must be at least 5 characters.`);
      return;
    }

    setError(null);
    setIsLoading(true);

    window.setTimeout(() => {
      const nickname =
        DEMO_NICKNAMES[cleaned] ||
        `Player_${cleaned.replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase()}`;

      onLogin({
        uid: cleaned,
        nickname,
        region,
        gameId: selectedGame.id,
        level: 64,
        currentBalance: 140,
        authMethod: 'uid',
      });
      setIsLoading(false);
      setStep('select');
    }, 320);
  };

  const handleSocialLogin = (providerId: SocialProvider) => {
    const provider = SOCIAL_PROVIDERS.find((p) => p.id === providerId);
    if (!provider) return;

    setError(null);
    setLoadingProvider(providerId);

    window.setTimeout(() => {
      onLogin({
        uid: provider.demoUid,
        nickname: provider.demoName,
        region,
        gameId: selectedGame.id,
        level: 72,
        currentBalance: 320,
        authMethod: providerId,
      });
      setLoadingProvider(null);
      setStep('select');
    }, 320);
  };

  const handleConfirmQuickTopup = () => {
    if (!player) {
      setStep('login');
      return;
    }
    setIsTopupProcessing(true);
    window.setTimeout(() => {
      onQuickTopup(selectedTier);
      setCompletedTier(selectedTier);
      setIsTopupProcessing(false);
      setStep('done');
    }, 400);
  };

  const handleSwitchAccount = () => {
    onLogout();
    setUidInput('');
    setStep('login');
    setCompletedTier(null);
  };

  return (
    <div id="player-login" className="relative pt-7">
      {/* Overlapping Top-Center Game Crest */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
        <GameEmblem gameId={selectedGame.id} className="w-16 h-16" />
      </div>

      <div className="bg-white text-slate-900 rounded-2xl shadow-2xl shadow-black/40 border border-slate-200/80 pt-12 pb-7 px-6 sm:px-7">
        {/* STEP 1: PLAYER ID LOGIN */}
        {step === 'login' && (
          <div>
            <div className="text-center mb-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Player ID Login
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {selectedGame.name} · Instant UID Verification
              </p>
            </div>

            <form onSubmit={handleUidSubmit} className="space-y-4" noValidate>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="player-uid-input" className="text-xs font-semibold text-slate-700">
                    {selectedGame.uidLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowHelp((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                    aria-expanded={showHelp}
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Find ID</span>
                  </button>
                </div>

                <input
                  id="player-uid-input"
                  type="text"
                  value={uidInput}
                  onChange={(e) => {
                    setUidInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={selectedGame.uidPlaceholder}
                  autoComplete="off"
                  className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 font-mono text-sm tabular-nums focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/10 transition-all"
                />

                {showHelp && (
                  <p className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                    {selectedGame.uidHelpText}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="player-region-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Server Region
                </label>
                <select
                  id="player-region-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/10 transition-all cursor-pointer"
                >
                  {selectedGame.regions.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || loadingProvider !== null}
                className="w-full h-12 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.99] disabled:opacity-70 text-white font-semibold text-sm shadow-sm shadow-violet-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Verifying Player ID...</span>
                  </>
                ) : (
                  <span>Login</span>
                )}
              </button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs font-medium text-slate-500">
                  Or login with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {SOCIAL_PROVIDERS.map((provider) => {
                const isProviderLoading = loadingProvider === provider.id;
                return (
                  <button
                    key={provider.id}
                    type="button"
                    onClick={() => handleSocialLogin(provider.id)}
                    disabled={isLoading || loadingProvider !== null}
                    aria-label={`Login with ${provider.label}`}
                    title={`Login with ${provider.label}`}
                    className="h-12 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-sm flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-60"
                  >
                    {isProviderLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-violet-600" aria-hidden="true" />
                    ) : (
                      <SocialProviderIcon provider={provider.id} className="w-6 h-6" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>Official encrypted UID lookup · Password never required</span>
            </div>
          </div>
        )}

        {/* STEP 2: PLEASE SELECT THE AMOUNT OF DIAMONDS */}
        {step === 'select' && player && (
          <div className="space-y-4">
            {/* Compact Verified Player Header */}
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-slate-800 truncate">{player.nickname}</span>
                <span className="text-slate-400" aria-hidden="true">·</span>
                <span className="font-mono text-slate-600 tabular-nums truncate">
                  {player.uid}
                </span>
              </div>
              <button
                type="button"
                onClick={handleSwitchAccount}
                className="text-violet-600 hover:text-violet-700 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Switch ID
              </button>
            </div>

            <div className="text-center">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Please select the amount of {selectedGame.currencyName}
              </h2>
            </div>

            {/* Featured Garena Shells / Selected Package Preview Box */}
            <div className="rounded-xl bg-slate-100/90 border border-slate-200/80 p-4 flex flex-col items-center text-center">
              <span className="text-[11px] font-semibold tracking-wide uppercase text-rose-700 mb-1">
                {selectedGame.id === 'free-fire' ? 'Garena Shells' : selectedGame.publisher}
              </span>
              <DiamondIllustration tier={selectedTier.tier} className="w-24 h-20 my-1" />
              <div className="font-display text-lg font-bold text-slate-900 tabular-nums">
                {selectedTier.diamonds.toLocaleString('en-US')} {selectedGame.currencyName}
              </div>
              <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                {selectedTier.shells.toLocaleString('en-US')} Shells · {formatPrice(selectedTier.priceUsd, currency)}
              </div>
            </div>

            {/* 4 Selectable Diamond Rows */}
            <div className="space-y-2.5" role="radiogroup" aria-label="Diamond packages">
              {QUICK_DIAMOND_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`w-full h-12 px-4 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                      isSelected
                        ? 'border-2 border-violet-600 bg-violet-50/50 shadow-xs'
                        : 'border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <MiniDiamondIcon className="w-5 h-5 shrink-0" />
                    <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-800 tabular-nums">
                      <span className="font-mono text-slate-900">{tier.shells}</span>
                      <span className="text-slate-300" aria-hidden="true">|</span>
                      <span>
                        {selectedGame.currencyName} ×{' '}
                        <span className="font-bold text-slate-950">
                          {tier.diamonds.toLocaleString('en-US')}
                        </span>
                      </span>
                    </div>
                    <MiniDiamondIcon className="w-5 h-5 shrink-0" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleConfirmQuickTopup}
              disabled={isTopupProcessing}
              className="w-full h-12 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.99] disabled:opacity-70 text-white font-semibold text-base shadow-sm shadow-violet-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
            >
              {isTopupProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Delivering {selectedGame.currencyName}...</span>
                </>
              ) : (
                <span>Topup</span>
              )}
            </button>
          </div>
        )}

        {/* STEP 3: DONE / CONFIRMATION */}
        {step === 'done' && player && completedTier && (
          <div className="space-y-5 text-center">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Done
              </h2>
              <p className="text-base font-medium text-slate-700">
                Hello{' '}
                <span className="font-mono font-bold text-violet-700 tabular-nums">
                  {player.uid}
                </span>
                !
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-emerald-700">
                You have successfully completed a Diamond top-up of
              </p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                {completedTier.diamonds.toLocaleString('en-US')} {selectedGame.currencyName}!
              </p>
            </div>

            {/* Framed Violet-Bordered Diamond Summary Card */}
            <div className="max-w-[230px] mx-auto rounded-2xl border-2 border-violet-600 bg-slate-50/70 px-6 py-5 flex flex-col items-center space-y-2.5 shadow-sm">
              <DiamondIllustration tier={completedTier.tier} className="w-24 h-20" />
              <div className="px-4 py-1 rounded-lg bg-slate-200/80 font-mono text-base font-bold text-slate-900 tabular-nums">
                {completedTier.diamonds.toLocaleString('en-US')}
              </div>
              <div className="text-sm font-semibold text-slate-700">
                {selectedGame.currencyName}
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleSwitchAccount}
                className="w-full h-12 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.99] text-white font-semibold text-base shadow-sm shadow-violet-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
              >
                <span>Topup Again</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
