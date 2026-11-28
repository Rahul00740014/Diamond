import React, { useState } from 'react';
import { CheckCircle2, Copy, Receipt, Search, X } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { GAMES } from '../data/catalog';
import { OrderReceipt } from '../types/topup';

interface OrderReceiptModalProps {
  receipt: OrderReceipt | null;
  onClose: () => void;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({ receipt, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!receipt) return null;

  const game = GAMES.find((g) => g.id === receipt.player.gameId) || GAMES[0];
  const totalCredited =
    receipt.pkg.baseAmount + receipt.pkg.bonusAmount + receipt.extraBonus;

  const copyOrderId = () => {
    navigator.clipboard?.writeText(receipt.orderId);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 pb-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="receipt-modal-title" className="font-display text-lg font-bold text-slate-900">
                Top-Up Delivered
              </h2>
              <p className="text-xs text-slate-500">
                {receipt.createdAt} · {game.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div>
              <div className="text-[11px] font-medium text-slate-500">Order Reference</div>
              <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {receipt.orderId}
              </div>
            </div>
            <button
              type="button"
              onClick={copyOrderId}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Recipient</dt>
              <dd className="font-medium text-slate-900 text-right">
                {receipt.player.nickname}{' '}
                <span className="font-mono text-xs text-slate-500">({receipt.player.uid})</span>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Package</dt>
              <dd className="font-medium text-slate-900">{receipt.pkg.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Credited {game.currencyName}</dt>
              <dd className="font-mono font-semibold text-sky-700 tabular-nums">
                +{totalCredited.toLocaleString('en-US')}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Payment Method</dt>
              <dd className="font-medium text-slate-900">{receipt.paymentMethod.name}</dd>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between gap-4">
              <dt className="font-semibold text-slate-900">Amount Paid</dt>
              <dd className="font-mono text-base font-bold text-slate-900 tabular-nums">
                {formatPrice(receipt.totalChargedUsd, receipt.currency)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

interface OrderHistoryDrawerProps {
  isOpen: boolean;
  orders: OrderReceipt[];
  onClose: () => void;
  onSelectOrder: (receipt: OrderReceipt) => void;
}

export const OrderHistoryDrawer: React.FC<OrderHistoryDrawerProps> = ({
  isOpen,
  orders,
  onClose,
  onSelectOrder,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filtered = orders.filter((order) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      order.orderId.toLowerCase().includes(q) ||
      order.player.uid.toLowerCase().includes(q) ||
      order.player.nickname.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Track orders"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Track Orders</h2>
            <p className="text-xs text-slate-500">Verify status by Order ID or Player UID</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Order ID (e.g. PV-) or Player UID"
              className="w-full h-10 pl-10 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-violet-600"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-14 px-6">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <Receipt className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {orders.length === 0 ? 'No top-up orders yet' : 'No matching orders found'}
              </p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {orders.length === 0
                  ? 'Verify your Player ID and complete a top-up to see instant delivery receipts here.'
                  : 'Check the Order ID or Player UID and try again.'}
              </p>
            </div>
          ) : (
            filtered.map((order) => (
              <button
                key={order.orderId}
                type="button"
                onClick={() => onSelectOrder(order)}
                className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-violet-300 hover:bg-slate-50/70 transition-all cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    {order.orderId}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700">
                    {order.status}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-800">{order.pkg.name}</span>
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {formatPrice(order.totalChargedUsd, order.currency)}
                  </span>
                </div>
                <div className="text-xs text-slate-500 font-mono tabular-nums">
                  {order.player.nickname} · UID {order.player.uid}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
