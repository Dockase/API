import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Dockase API pricing — pure pay-as-you-go. A prepaid USD wallet, per-endpoint prices, no subscription. Charged in NGN via Paystack.",
};

const prices = [
  { path: "/v1/query", price: "$0.20", note: "Full legal research with grounded authorities" },
  { path: "/v1/kyb/*", price: "$0.75", note: "Merchant KYB assessments (registry-backed)" },
  { path: "/v1/contracts/*", price: "$0.25", note: "Senior-counsel contract analysis" },
  { path: "/v1/verify/*", price: "$0.10", note: "CAC, TIN & SCUML verification checks" },
  { path: "/v1/stores/*", price: "$0.05", note: "Document stores: upload, indexing, queries" },
  { path: "/v1/judgments/*", price: "$0.02", note: "26,000+ Nigerian judgments, full text & citation graph" },
  { path: "/v1/embeddings", price: "$0.01", note: "amicus-embed-ng-v1 legal embeddings" },
  { path: "/v1/statutes/*", price: "$0.01", note: "Statutes in clean markdown" },
  { path: "/v1/citations/*", price: "$0.01", note: "Spectra citation verification" },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Pricing
        </p>
        <h1 className="mt-3 max-w-xl text-3xl font-semibold text-heading sm:text-4xl">
          Pay only for what you use
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          No subscriptions, no monthly quotas, no expiry. Every API call has a
          listed price and draws from your prepaid wallet. Every account starts
          with a <span className="font-semibold text-heading">$5 trial credit</span>{" "}
          — no card required to try it.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/signup"
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Start with $5 free
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
          >
            Top up in the dashboard
          </Link>
        </div>
      </div>

      <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-bg-raised/60">
        <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-border bg-fill-subtle px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted sm:grid-cols-[1fr_2fr_auto]">
          <span>Endpoint</span>
          <span className="hidden sm:inline">What you get</span>
          <span className="text-right">Per call</span>
        </div>
        {prices.map((p) => (
          <div
            key={p.path}
            className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border px-6 py-4 last:border-b-0 sm:grid-cols-[1fr_2fr_auto]"
          >
            <code className="text-sm text-heading">{p.path}</code>
            <span className="hidden text-sm text-muted sm:inline">{p.note}</span>
            <span className="text-right text-sm font-semibold text-heading tabular-nums">
              {p.price}
            </span>
          </div>
        ))}
        <div className="border-t border-border bg-fill-subtle px-6 py-3 text-xs text-muted">
          Any other API path: $0.02/call. Account, login, and key-management calls are always free.
        </div>
      </div>

      <div className="mt-16 max-w-3xl space-y-6 rounded-2xl border border-border bg-bg-raised/60 p-8 text-sm leading-relaxed text-muted">
        <h2 className="text-lg font-semibold text-heading">How billing works</h2>
        <p>
          Your wallet is denominated in USD so prices never drift with exchange
          rates. Top up any amount from $5 to $1,000 — checkout charges the NGN
          equivalent through Paystack at the current rate. Top-ups and call
          charges are itemised in your dashboard ledger, so every kobo is
          accounted for.
        </p>
        <p>
          Calls stop when your balance can&apos;t cover the endpoint price —
          there is no surprise overage and no card-on-file billing. Top up and
          you&apos;re running again in seconds.
        </p>
        <p>
          Legacy plan tiers (Free / Pro / Enterprise) no longer bill monthly;
          existing paid subscriptions were converted to wallet credit at two
          months&apos; value. Rate limits still apply per key to keep the
          service fair for everyone.
        </p>
        <p>
          Keys, usage metrics, wallet, and top-ups all live in your{" "}
          <Link href="/dashboard" className="text-accent hover:text-accent-hover">
            developer dashboard
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
