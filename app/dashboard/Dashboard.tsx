"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ApiKeyBanner from "@/components/ApiKeyBanner";
import CodeBlock from "@/components/CodeBlock";
import WalletPanel from "@/components/WalletPanel";
import {
  type Account,
  ApiError,
  clearToken,
  getAccount,
  getToken,
  regenerateKey,
  toggleOverage,
} from "@/lib/api";

const PLAN_PRICES: Record<string, number> = { FREE: 0, PRO: 29, ENTERPRISE: 99 };
// Overage rates per 1M tokens, from /pricing. The account payload has no cost
// field, so the est. USD figure is computed client-side from overage_tokens.
const OVERAGE_RATE_PER_1M: Record<string, number | null> = {
  FREE: null,
  PRO: 0.25,
  ENTERPRISE: 0.2,
};

function fmt(n: number | null | undefined): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return n.toLocaleString("en-US");
}

function UsageBar({
  label,
  used,
  limit,
}: {
  label: string;
  used: number;
  limit: number;
}) {
  const pct = limit > 0 ? Math.min(100, (used / limit) * 100) : 0;
  const hot = limit > 0 && used / limit >= 0.8;
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-heading">{label}</span>
        <span className="font-mono text-xs text-muted">
          {fmt(used)} / {fmt(limit)}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-fill-subtle">
        <div
          className={`h-full rounded-full transition-all ${hot ? "bg-rose-500" : "bg-accent"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {hot && (
        <p className="mt-1.5 text-xs text-rose-600">
          Over 80% of your monthly allowance used.
        </p>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <div className="flex items-center justify-center py-32">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-border-strong border-t-accent"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const [account, setAccount] = useState<Account | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [confirmRegen, setConfirmRegen] = useState(false);
  const [regenBusy, setRegenBusy] = useState(false);
  const [newKey, setNewKey] = useState<string | null>(null);

  const [toggleBusy, setToggleBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setAccount(await getAccount());
    } catch (err) {
      setLoadError(
        err instanceof ApiError ? err.message : "Couldn't load your account.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    load();
  }, [load, router]);

  async function onRegenerate() {
    setRegenBusy(true);
    setActionError(null);
    try {
      const res = await regenerateKey();
      setNewKey(res.api_key ?? null);
      setConfirmRegen(false);
      await load();
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Regeneration failed.");
      setConfirmRegen(false);
    } finally {
      setRegenBusy(false);
    }
  }

  async function onToggleOverage() {
    setToggleBusy(true);
    setActionError(null);
    try {
      const res = await toggleOverage();
      setAccount((a) => (a ? { ...a, overage_enabled: res.overage_enabled } : a));
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Couldn't update overage.");
    } finally {
      setToggleBusy(false);
    }
  }

  function signOut() {
    clearToken();
    window.location.href = "/";
  }

  if (loading) return <Spinner />;

  if (loadError || !account) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-8 text-center">
          <h1 className="text-lg font-semibold text-heading">
            Couldn&rsquo;t load your dashboard
          </h1>
          <p className="mt-2 text-sm text-rose-700">{loadError ?? "Unknown error."}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={load}
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              Try again
            </button>
            <button
              onClick={signOut}
              className="rounded-xl border border-border bg-bg-raised px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const plan = (account.plan_type ?? "FREE").toUpperCase();
  const planPrice = account.plan_price_usd ?? PLAN_PRICES[plan] ?? null;
  const overageRate = OVERAGE_RATE_PER_1M[plan] ?? null;
  const overageCost =
    overageRate !== null && typeof account.overage_tokens === "number"
      ? (account.overage_tokens / 1_000_000) * overageRate
      : null;

  const mcpSnippet = `{
  "mcpServers": {
    "dockase-legal": {
      "url": "https://mcp.dockase.com/mcp",
      "headers": {
        "Authorization": "Bearer ${account.key_prefix ?? "dk_live_"}..."
      }
    }
  }
}`;

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Developer dashboard
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
            API keys, wallet &amp; MCP
          </h1>
          <p className="mt-2 text-sm text-muted">
            Manage your PAYG wallet and usage here, or create, regenerate, and
            delete keys in your main Dockase workspace.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/docs"
            className="rounded-xl border border-border bg-bg-raised px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
          >
            API docs
          </Link>
          <button
            onClick={signOut}
            className="rounded-xl border border-border bg-bg-raised px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
          >
            Sign out
          </button>
        </div>
      </div>

      {newKey && (
        <div className="mt-8">
          <ApiKeyBanner apiKey={newKey} />
        </div>
      )}

      {actionError && (
        <div className="mt-6 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {actionError}
        </div>
      )}

      <div className="mt-8 space-y-6">
        {/* API key */}
        <section className="rounded-2xl border border-border bg-bg-raised p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Credentials
              </p>
              <h2 className="mt-1 text-lg font-semibold text-heading">API key</h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                account.is_active
                  ? "bg-accent-soft text-accent-hover"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {account.is_active ? "Active" : "Suspended"}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <code className="rounded-xl border border-border bg-fill-subtle px-4 py-2.5 font-mono text-sm text-heading">
              {account.key_prefix ?? "dk_"}&hellip;
            </code>
            <CopyPrefix prefix={account.key_prefix ?? ""} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Only the prefix is stored here. The full key was shown once at
            creation — keep it server-side. Need multiple keys or want to create,
            regenerate, or permanently delete a key? Manage your full key
            lifecycle anytime in{" "}
            <a
              href="https://app.dockase.com/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:text-accent-hover"
            >
              app.dockase.com/developers
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="https://app.dockase.com/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              Manage keys in app.dockase.com
              <span aria-hidden="true">&rarr;</span>
            </a>
            <button
              onClick={() => setConfirmRegen(true)}
              className="rounded-xl border border-border bg-bg-raised px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
            >
              Regenerate key
            </button>
          </div>
        </section>

        {/* Hosted Remote MCP */}
        <section className="rounded-2xl border border-border bg-bg-raised p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
                Hosted Remote MCP · Streamable HTTP
              </p>
              <h2 className="mt-1 text-lg font-semibold text-heading">
                Connect your AI assistants
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                Point Claude Code, Cursor, Windsurf, or Kimi at{" "}
                <code className="font-mono text-[13px] text-accent-hover">
                  https://mcp.dockase.com/mcp
                </code>{" "}
                with your{" "}
                <code className="font-mono text-[13px] text-heading">dk_</code>{" "}
                key. Exposes 4 read-only, safety-annotated tools (
                <code className="font-mono text-xs text-heading">dockase_research</code>,{" "}
                <code className="font-mono text-xs text-heading">dockase_search_judgments</code>,{" "}
                <code className="font-mono text-xs text-heading">dockase_verify_citations</code>,{" "}
                <code className="font-mono text-xs text-heading">dockase_kyb_screen</code>)
                billed directly to your PAYG wallet.
              </p>
            </div>
            <Link
              href="/docs#mcp"
              className="shrink-0 rounded-xl border border-border bg-bg px-4 py-2 text-xs font-semibold text-heading transition-colors hover:border-border-strong"
            >
              MCP docs &rarr;
            </Link>
          </div>
          <div className="mt-5">
            <CodeBlock
              code={mcpSnippet}
              lang="json"
              title="MCP client configuration"
            />
          </div>
        </section>

        {/* Usage */}
        <section className="rounded-2xl border border-border bg-bg-raised p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-heading">Usage</h2>
            {account.last_reset_date && (
              <span className="font-mono text-xs text-muted">
                Metering since {account.last_reset_date}
              </span>
            )}
          </div>
          <div className="mt-6 space-y-6">
            <UsageBar
              label="Queries this month"
              used={account.queries_used ?? 0}
              limit={account.query_limit ?? 0}
            />
            <UsageBar
              label="Embedding tokens this month"
              used={account.tokens_used ?? 0}
              limit={account.token_limit ?? 0}
            />
          </div>

          <div className="mt-8 rounded-xl border border-border bg-fill-subtle p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-heading">Overage</p>
                <p className="mt-1 text-sm text-muted">
                  {fmt(account.overage_tokens)} tokens accrued
                  {overageCost !== null && (
                    <>
                      {" "}
                      &middot; est.{" "}
                      <span className="font-semibold text-heading">
                        ${overageCost.toFixed(2)}
                      </span>
                    </>
                  )}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Overage is billed in $5 blocks on your next invoice.
                </p>
              </div>
              <button
                onClick={onToggleOverage}
                disabled={toggleBusy}
                role="switch"
                aria-checked={!!account.overage_enabled}
                aria-label="Toggle overage billing"
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${
                  account.overage_enabled ? "bg-accent" : "bg-border-strong"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
                    account.overage_enabled ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            <p className="mt-2 text-xs text-muted">
              Legacy token-overage setting — all calls are now charged to your
              pay-as-you-go wallet at the listed per-endpoint prices.
            </p>
          </div>
        </section>

        {/* PAYG wallet */}
        <WalletPanel />

        {/* Plan */}
        <section className="rounded-2xl border border-border bg-bg-raised p-8">
          <h2 className="text-lg font-semibold text-heading">Plan</h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/40 bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">
              {plan}
            </span>
            {planPrice !== null && (
              <span className="text-sm text-muted">
                ${planPrice}/month
              </span>
            )}
            <span className="font-mono text-xs text-muted">
              {fmt(account.rate_limit_per_minute)} req/min
            </span>
          </div>
          <p className="mt-4 text-sm text-muted">
            Billing is pay-as-you-go — your wallet above is all you need.
            Legacy plan tiers now only set your rate limit. Questions?{" "}
            <a
              href="mailto:support@dockase.com"
              className="text-accent hover:text-accent-hover"
            >
              support@dockase.com
            </a>
          </p>
        </section>
      </div>

      {/* Regenerate confirm modal */}
      {confirmRegen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-heading/40 px-6 backdrop-blur-sm"
          onClick={() => !regenBusy && setConfirmRegen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-bg-raised p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="regen-title"
          >
            <h3 id="regen-title" className="text-lg font-semibold text-heading">
              Regenerate API key?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Your current key stops working the moment a new one is issued —
              existing integrations break immediately. The new key is shown
              once.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmRegen(false)}
                disabled={regenBusy}
                className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                onClick={onRegenerate}
                disabled={regenBusy}
                className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-60"
              >
                {regenBusy ? "Regenerating…" : "Regenerate"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CopyPrefix({ prefix }: { prefix: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prefix);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable — leave state unchanged
    }
  }

  return (
    <button
      onClick={copy}
      className="rounded-xl border border-border bg-bg-raised px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-border-strong"
    >
      {copied ? "Copied" : "Copy prefix"}
    </button>
  );
}
