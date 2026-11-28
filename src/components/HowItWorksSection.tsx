import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const STEPS = [
  {
    number: '01.',
    title: 'Verify Your Player ID',
    description:
      'Enter your numeric Player UID or sign in with your linked social account. Only your public ID is needed—never your password.',
  },
  {
    number: '02.',
    title: 'Choose Diamond Tier',
    description:
      'Select from standard diamond pouches, bonus chests, or 7-day and 30-day memberships with transparent local pricing.',
  },
  {
    number: '03.',
    title: 'Instant Account Credit',
    description:
      'Complete checkout with card, mobile wallet, or gaming pins. Diamonds are credited directly to your in-game mailbox within seconds.',
  },
];

const FAQS = [
  {
    q: 'Do I need to share my game account password?',
    a: 'Never. PrismVault uses official UID verification. Simply enter your public Player ID or authenticate via an authorized social provider to look up your nickname and server.',
  },
  {
    q: 'How fast are diamonds delivered after checkout?',
    a: 'Most top-ups arrive inside your in-game account within 5 to 15 seconds. You also receive a permanent Order Reference ID to track every transaction.',
  },
  {
    q: 'Can I apply promo codes on top of package bonuses?',
    a: 'Yes. Enter a valid promo code such as PRISM10 in the Order Summary panel before checkout to receive an additional 10% bonus on your base diamond pack.',
  },
];

export const HowItWorksSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="how-it-works" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {/* 3-Step Editorial Process */}
        <div>
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-700 mb-1.5">
              Three-Step Delivery
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Direct UID top-up built for speed and account safety
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.number} className="pt-5 border-t border-slate-200 space-y-2">
                <span className="font-mono text-xs font-semibold text-violet-700">
                  {step.number}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Support & FAQ */}
        <div id="support" className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-slate-200">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
              Help & Verification
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Common Questions
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Need help locating a transaction? Use Track Order in the top bar with your order reference.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-violet-700 transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-violet-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-slate-600 leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
