import React, { useState } from 'react';
import { GameId, SocialProvider } from '../types/topup';

export const GameEmblem: React.FC<{ gameId: GameId; className?: string }> = ({
  gameId,
  className = 'w-14 h-14',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (gameId === 'free-fire') {
    if (!imgFailed) {
      return (
        <div
          className={`${className} rounded-2xl overflow-hidden shadow-lg shadow-black/45 border-2 border-white bg-slate-950`}
        >
          <img
            src="/assets/aistudio/free_fire_108a2a8d.webp"
            alt="Free Fire"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className={`${className} rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 p-0.5 shadow-lg shadow-orange-950/30`}
      >
        <div className="w-full h-full rounded-[14px] bg-slate-950/90 flex items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="ffFlame" x1="12" y1="8" x2="36" y2="42" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" />
                <stop offset="0.55" stopColor="#F97316" />
                <stop offset="1" stopColor="#E11D48" />
              </linearGradient>
            </defs>
            <path
              d="M25.5 6C25.5 6 33 13.5 33 21.5C33 24.4 31.8 26.8 30.2 28.4C32.4 26.4 34 23.8 34.4 20.6C37.5 23.6 39 27.6 38.2 32.1C37.1 38.2 31.4 42 24.5 42C16.8 42 11 36.2 11 28.5C11 22.3 15.1 17.5 19.2 13.4C21.8 10.8 24.1 8.4 25.5 6Z"
              fill="url(#ffFlame)"
            />
            <path
              d="M24 19L29.5 27.5L24 36L18.5 27.5L24 19Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (gameId === 'mobile-legends') {
    return (
      <div
        className={`${className} rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-blue-950/30`}
      >
        <div className="w-full h-full rounded-[14px] bg-slate-950/90 flex items-center justify-center">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
            <path d="M24 7L38 14V25C38 33.5 31.8 39.2 24 42C16.2 39.2 10 33.5 10 25V14L24 7Z" stroke="#60A5FA" strokeWidth="2.5" fill="#1E3A8A" fillOpacity="0.5" />
            <path d="M17 31V17L24 24L31 17V31" stroke="#F8FAFC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    );
  }

  if (gameId === 'valorant') {
    return (
      <div
        className={`${className} rounded-2xl bg-gradient-to-br from-rose-500 to-red-700 p-0.5 shadow-lg shadow-rose-950/30`}
      >
        <div className="w-full h-full rounded-[14px] bg-slate-950/95 flex items-center justify-center">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
            <path d="M10 13L21.5 35H14.5L10 26.5V13Z" fill="#FB7185" />
            <path d="M38 13V26.5L33.5 35H26.5L38 13Z" fill="#F43F5E" />
            <path d="M18.5 23L24 33.5L29.5 23H18.5Z" fill="#FFFFFF" fillOpacity="0.9" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 p-0.5 shadow-lg shadow-amber-950/30`}
    >
      <div className="w-full h-full rounded-[14px] bg-slate-950/95 flex items-center justify-center">
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <rect x="11" y="13" width="26" height="22" rx="4" stroke="#FBBF24" strokeWidth="2.5" />
          <path d="M18 21H30M18 27H26" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export const SocialProviderIcon: React.FC<{ provider: SocialProvider; className?: string }> = ({
  provider,
  className = 'w-5 h-5',
}) => {
  if (provider === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#1877F2" />
        <path
          d="M15.12 12.88L15.62 9.64H12.51V7.54C12.51 6.65 12.95 5.79 14.34 5.79H15.76V3.03C15.76 3.03 14.47 2.81 13.24 2.81C10.67 2.81 8.99 4.37 8.99 7.19V9.64H6.15V12.88H8.99V20.72C9.56 20.81 10.14 20.86 10.75 20.86C11.35 20.86 11.94 20.81 12.51 20.72V12.88H15.12Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (provider === 'google') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M21.805 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 01-2.04 3.08v2.56h3.3c1.93-1.78 3.045-4.4 3.045-7.45z"
          fill="#4285F4"
        />
        <path
          d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.62-2.09.98-3.47.98-2.66 0-4.92-1.8-5.73-4.22H2.87v2.64A10.22 10.22 0 0012 22z"
          fill="#34A853"
        />
        <path
          d="M6.27 13.73a6.12 6.12 0 010-3.46V7.63H2.87a10.22 10.22 0 000 8.74l3.4-2.64z"
          fill="#FBBC05"
        />
        <path
          d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2 8.01 2 4.55 4.29 2.87 7.63l3.4 2.64c.81-2.42 3.07-4.22 5.73-4.22z"
          fill="#EA4335"
        />
      </svg>
    );
  }

  if (provider === 'apple') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M16.365 12.43c-.022-2.297 1.874-3.404 1.959-3.457-1.069-1.561-2.73-1.775-3.318-1.798-1.409-.144-2.756.832-3.471.832-.717 0-1.82-.813-2.995-.79-1.537.023-2.957.896-3.748 2.275-1.601 2.775-.409 6.882 1.148 9.134.762 1.102 1.668 2.34 2.86 2.296 1.15-.046 1.584-.743 2.974-.743 1.389 0 1.781.743 2.993.72 1.236-.022 2.018-1.122 2.773-2.228.875-1.278 1.234-2.517 1.255-2.581-.027-.012-2.408-.924-2.43-3.66zm-2.276-6.724c.634-.768 1.061-1.836.944-2.902-.914.037-2.022.608-2.677 1.375-.586.678-1.1 1.766-.962 2.808 1.019.079 2.061-.514 2.695-1.281z"
          fill="#0F172A"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#0077FF" />
      <path
        d="M12.77 16.45c-4.96 0-7.79-3.4-7.91-9.05h2.48c.08 4.15 1.91 5.91 3.36 6.27V7.4h2.34v3.58c1.43-.15 2.93-1.79 3.44-3.58h2.34c-.39 2.21-2.02 3.85-3.18 4.52 1.16.54 3.01 1.96 3.72 4.53h-2.57c-.55-1.71-1.92-3.04-3.75-3.22v3.22h-.27z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

export const DiamondIllustration: React.FC<{ tier: 1 | 2 | 3 | 4 | 5 | 6; className?: string }> = ({
  tier,
  className = 'w-20 h-20',
}) => {
  const count = Math.min(tier, 3);
  return (
    <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`gemTop-${tier}`} x1="20" y1="12" x2="100" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" />
          <stop offset="0.5" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={`gemLeft-${tier}`} x1="25" y1="30" x2="60" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`gemRight-${tier}`} x1="60" y1="30" x2="96" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>

      {/* Subtle shadow base */}
      <ellipse cx="60" cy="84" rx={tier >= 4 ? 38 : 26} ry="5" fill="#0F172A" fillOpacity="0.09" />

      {/* Background secondary gems for higher tiers */}
      {count >= 2 && (
        <g transform="translate(-22, 10) scale(0.68)">
          <polygon points="60,16 86,34 60,76 34,34" fill={`url(#gemLeft-${tier})`} opacity="0.88" />
          <polygon points="60,16 86,34 60,40 34,34" fill="#E0F2FE" opacity="0.85" />
        </g>
      )}
      {count >= 3 && (
        <g transform="translate(46, 12) scale(0.68)">
          <polygon points="60,16 86,34 60,76 34,34" fill={`url(#gemRight-${tier})`} opacity="0.92" />
          <polygon points="60,16 86,34 60,40 34,34" fill="#BAE6FD" opacity="0.85" />
        </g>
      )}

      {/* Primary center faceted diamond */}
      <g transform={tier >= 5 ? 'translate(0, -4) scale(1.06)' : 'translate(0, 0)'}>
        {/* Crown */}
        <polygon points="40,18 80,18 94,36 26,36" fill={`url(#gemTop-${tier})`} />
        {/* Crown table */}
        <polygon points="44,18 76,18 72,30 48,30" fill="#E0F2FE" />
        {/* Left & right crown facets */}
        <polygon points="44,18 48,30 26,36" fill="#7DD3FC" />
        <polygon points="76,18 94,36 72,30" fill="#0284C7" />
        {/* Pavilion left, center, right */}
        <polygon points="26,36 48,36 60,80" fill={`url(#gemLeft-${tier})`} />
        <polygon points="48,36 72,36 60,80" fill="#38BDF8" />
        <polygon points="72,36 94,36 60,80" fill={`url(#gemRight-${tier})`} />
        {/* Crisp facet highlights */}
        <polygon points="48,30 72,30 72,36 48,36" fill="#BAE6FD" fillOpacity="0.7" />
        <path
          d="M40 18H80L94 36L60 80L26 36L40 18Z"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Tier 5-6 royal aura ring */}
      {tier >= 5 && (
        <path
          d="M24 22L26 16L28 22L34 24L28 26L26 32L24 26L18 24L24 22Z"
          fill="#7C3AED"
          fillOpacity="0.85"
        />
      )}
      {tier === 6 && (
        <path
          d="M93 14L94.5 10L96 14L100 15.5L96 17L94.5 21L93 17L89 15.5L93 14Z"
          fill="#38BDF8"
          fillOpacity="0.95"
        />
      )}
    </svg>
  );
};

export const MiniDiamondIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon points="6,4 18,4 22,9 2,9" fill="#7DD3FC" />
    <polygon points="7,4 17,4 15,8 9,8" fill="#E0F2FE" />
    <polygon points="2,9 9,9 12,21" fill="#38BDF8" />
    <polygon points="9,9 15,9 12,21" fill="#0EA5E9" />
    <polygon points="15,9 22,9 12,21" fill="#0284C7" />
    <path
      d="M6 4H18L22 9L12 21L2 9L6 4Z"
      stroke="#0369A1"
      strokeOpacity="0.35"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroDiamondBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Deep obsidian base gradient */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 72% 40%, rgba(109, 40, 217, 0.24), transparent 65%), radial-gradient(ellipse 65% 55% at 22% 75%, rgba(14, 165, 233, 0.16), transparent 60%), linear-gradient(180deg, #090D16 0%, #0E1525 100%)',
      }}
    />

    {/* Subtle architectural faceted crystal geometry */}
    <svg
      viewBox="0 0 1440 760"
      className="absolute inset-0 w-full h-full object-cover opacity-35"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="facet1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="facet2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Large low-contrast geometric crystal planes */}
      <polygon points="960,-40 1440,120 1280,540 860,320" fill="url(#facet2)" stroke="#8B5CF6" strokeOpacity="0.14" strokeWidth="1" />
      <polygon points="1020,260 1480,440 1320,760 880,620" fill="url(#facet1)" stroke="#38BDF8" strokeOpacity="0.15" strokeWidth="1" />
      <polygon points="0,420 340,290 480,680 80,760" fill="url(#facet1)" stroke="#38BDF8" strokeOpacity="0.1" strokeWidth="1" />
      <polygon points="620,620 820,480 980,760 540,760" fill="url(#facet2)" stroke="#A78BFA" strokeOpacity="0.1" strokeWidth="1" />
    </svg>
  </div>
);
