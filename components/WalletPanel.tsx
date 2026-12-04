"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError, getWallet, topUpWallet, type Wallet } from "@/lib/api";

const KIND_LABELS: Record<string, string> = {
  TOPUP: "Top-up",
  CHARGE: "API call",
  TRIAL_GRANT: "Trial credit",
  MIGRATION: "Plan conversion",
  ADJUST: "Adjustment",
};

export default function WalletPanel() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [amount, setAmount] = useState("25");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setWallet(await getWallet());
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't load the wallet.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onTopUp() {
    setBusy(true);
    setError(null);
    try {
      const res = await topUpWallet(Number(amount));
      if (res.authorization_url) {
        window.location.href = res.authorization_url;
      } else {
        setError("No checkout URL returned — please try again.");
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Top-up failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-bg-raised p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-heading">Pay-as-you-go wallet</h2>
        <span className="rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-xs font-semibold text-gold">
          Never expires
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">
        Every API call is charged at its listed per-endpoint price. No monthly
        subscription — top up and only pay for what you use. Your balance is
        held in USD; checkout charges the NGN equivalent via Paystack.
      </p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-4xl font-semibold text-heading">
          ${wallet ? Number(wallet.balance_usd).toFixed(2) : "—"}
        </span>
        <span className="text-sm text-muted">USD balance</span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          type="number"
          min={5}
          max={1000}
          step={5}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Top-up amount in USD"
          className="w-28 rounded-xl border border-border bg-fill-subtle px-4 py-2.5 text-sm text-heading"
        />
        <button
          onClick={onTopUp}
          disabled={busy}
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {busy ? "Redirecting…" : "Top up (min $5)"}
        </button>
        <span className="text-xs text-muted">
          You&rsquo;ll be sent to Paystack checkout to complete payment.
        </span>
      </div>
      {error && <p className="mt-3 text-sm text-rose-700">{error}</p>}

      {wallet && (
        <>
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-heading">
              Per-endpoint pricing <span className="font-normal text-muted">(per call, USD)</span>
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {wallet.prices.map((p) => (
                <div
                  key={p.prefix}
                  className="flex items-center justify-between rounded-lg bg-fill-subtle px-3 py-2"
                >
                  <code className="text-xs text-heading">{p.prefix}/*</code>
                  <span className="text-xs font-semibold text-heading">
                    ${Number(p.price_usd).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              Other API paths: ${wallet.default_price_usd}/call. Account and key
              management calls are always free.
            </p>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-heading">Recent wallet activity</h3>
              <button onClick={load} className="text-xs text-muted hover:text-heading">
                Refresh
              </button>
            </div>
            {wallet.transactions.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No wallet activity yet.</p>
            ) : (
              <div className="mt-3 space-y-2">
                {wallet.transactions.map((tx, i) => {
                  const positive = !tx.amount_usd.startsWith("-");
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-3 rounded-lg bg-fill-subtle px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-heading">
                          {KIND_LABELS[tx.kind] ?? tx.kind}
                          {tx.path ? ` — ${tx.path}` : ""}
                          {tx.description ? ` — ${tx.description}` : ""}
                        </p>
                        <p className="text-[11px] text-muted">
                          {new Date(tx.created_at).toLocaleString()} · balance $
                          {Number(tx.balance_after).toFixed(2)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-sm font-semibold tabular-nums ${
                          positive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {positive ? "+" : ""}${Number(tx.amount_usd).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
