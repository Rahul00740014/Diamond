import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090D16] text-slate-400 py-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display text-base font-bold text-white">PrismVault</div>
          <p className="text-xs text-slate-400">
            Official Digital Top-Up Center · Instant UID Delivery
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#player-login" className="hover:text-white transition-colors">
            Player Login
          </a>
          <a href="#topup-catalog" className="hover:text-white transition-colors">
            Diamond Packs
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#support" className="hover:text-white transition-colors">
            Support
          </a>
          <span className="text-slate-600" aria-hidden="true">|</span>
          <span>© 2026 PrismVault</span>
        </div>
      </div>
    </footer>
  );
};
