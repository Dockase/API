import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import MethodBadge from "@/components/MethodBadge";
import ScopeBadge from "@/components/ScopeBadge";

export const metadata: Metadata = {
  title: "Dockase Developer Platform — Knowledge Stores, Legal Data, Embeddings, KYB & MCP",
  description:
    "One verified legal & compliance API: isolated Knowledge Stores, 26,000+ Nigerian judgments with Spectra verification, legal-domain embeddings, instant KYB, and hosted MCP connectors.",
};

const storeSnippet = `curl -X POST https://api.dockase.com/v1/stores/str_9f4a/query \\
  -H "Authorization: Bearer dk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "What are the change-of-control triggers?",
    "top_k": 5
  }'`;

const judgmentSnippet = `curl -X POST https://api.dockase.com/v1/judgments/search \\
  -H "Authorization: Bearer dk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "locus standi in election petitions",
    "court_level": "SC",
    "limit": 5
  }'`;

const embeddingSnippet = `curl -X POST https://api.dockase.com/v1/embeddings \\
  -H "Authorization: Bearer dk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "amicus-embed-ng-v1",
    "input": ["condition precedent to jurisdiction", "pre-action notice"]
  }'`;

const kybSnippet = `curl -X POST https://api.dockase.com/v1/kyb/assess \\
  -H "Authorization: Bearer dk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "rc_number": "RC1842910",
    "company_name": "Zenith Infrastructure Ltd",
    "tin": "10482910-0001"
  }'`;

const mcpSnippet = `{
  "mcpServers": {
    "dockase-legal": {
      "url": "https://mcp.dockase.com/mcp",
      "headers": {
        "Authorization": "Bearer dk_YOUR_API_KEY"
      }
    }
  }
}`;

const mcpTools = [
  {
    name: "dockase_research",
    desc: "Grounded Nigerian legal research with verified authorities.",
  },
  {
    name: "dockase_search_judgments",
    desc: "Semantic search across 26,000+ Supreme Court & Appeal judgments.",
  },
  {
    name: "dockase_verify_citations",
    desc: "Spectra 5-state citation check — catches fabricated & overruled cases.",
  },
  {
    name: "dockase_kyb_screen",
    desc: "Live CAC, TIN & SCUML company screening with PASS / REVIEW / FAIL.",
  },
];

const endpointSuites = [
  {
    id: "stores-list",
    title: "Knowledge Stores",
    endpoints: [
      { method: "POST" as const, path: "/v1/stores", name: "Create a store", scope: "Global" as const, href: "/docs#stores-create" },
      { method: "POST" as const, path: "/v1/stores/{id}/documents", name: "Upload & OCR documents", scope: "Global" as const, href: "/docs#stores-documents" },
      { method: "POST" as const, path: "/v1/stores/{id}/query", name: "Query with page anchors", scope: "Global" as const, href: "/docs#stores-query" },
    ],
  },
  {
    id: "legal-list",
    title: "Judgments, Spectra & Embeddings",
    endpoints: [
      { method: "POST" as const, path: "/v1/judgments/search", name: "Search 26,000+ judgments", scope: "Nigeria" as const, href: "/docs#search-judgments" },
      { method: "POST" as const, path: "/v1/citations/verify", name: "Spectra citation verification", scope: "Nigeria" as const, href: "/docs#verify-citation" },
      { method: "POST" as const, path: "/v1/embeddings", name: "amicus-embed-ng-v1 embeddings", scope: "Global" as const, href: "/docs#embeddings" },
    ],
  },
  {
    id: "kyb-list",
    title: "Compliance & KYB",
    endpoints: [
      { method: "POST" as const, path: "/v1/kyb/assess", name: "One-call KYB decision", scope: "Nigeria" as const, href: "/docs#kyb-assess" },
      { method: "POST" as const, path: "/v1/verify/company", name: "Live CAC registry check", scope: "Nigeria" as const, href: "/docs#verify-company" },
      { method: "POST" as const, path: "/v1/verify/tin", name: "TIN & SCUML verification", scope: "Nigeria" as const, href: "/docs#verify-tin" },
    ],
  },
];

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO — Aiwyn Executive Editorial Positioning                  */}
      {/* ================================================================ */}
      <section className="relative pt-14 sm:pt-20">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 pb-16 sm:pb-24 text-center">
          <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-4">
            One API. Verified Legal &amp; Compliance Infrastructure.
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-heading leading-[1.08]">
            The legal &amp; compliance layer{" "}
            <span className="text-accent">your AI runs on</span>.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            Everything engineering teams need to build verifiable legal and
            compliance products — S3-shaped Knowledge Stores, 26,000+ Nigerian
            judgments, domain legal embeddings, one-call KYB, and hosted MCP
            connectors.
          </p>

          {/* 4 Clean Pillar Pills (2x2 mobile, 1x4 desktop) */}
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-2.5 sm:inline-grid sm:max-w-2xl sm:grid-cols-4 sm:gap-3">
            <a
              href="#knowledge-stores"
              className="flex items-center justify-center rounded-xl border border-border bg-bg-raised px-4 py-3 text-xs sm:text-sm font-semibold text-heading transition-colors hover:border-gold"
            >
              Knowledge Stores
            </a>
            <a
              href="#legal-data"
              className="flex items-center justify-center rounded-xl border border-border bg-bg-raised px-4 py-3 text-xs sm:text-sm font-semibold text-heading transition-colors hover:border-accent"
            >
              Judgments &amp; Spectra
            </a>
            <a
              href="#embeddings"
              className="flex items-center justify-center rounded-xl border border-border bg-bg-raised px-4 py-3 text-xs sm:text-sm font-semibold text-heading transition-colors hover:border-accent"
            >
              Legal Embeddings
            </a>
            <a
              href="#compliance"
              className="flex items-center justify-center rounded-xl border border-border bg-bg-raised px-4 py-3 text-xs sm:text-sm font-semibold text-heading transition-colors hover:border-gold"
            >
              Compliance &amp; KYB
            </a>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
            <a
              href="https://app.dockase.com/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto rounded-full bg-heading px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Create API Key on Dockase →
            </a>
            <Link
              href="/docs"
              className="w-full sm:w-auto rounded-full border border-border-strong bg-bg-raised px-7 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-accent"
            >
              Read API Reference
            </Link>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-muted">
            Create, regenerate, or revoke{" "}
            <code className="font-mono text-xs text-heading">dk_...</code> keys
            anytime inside{" "}
            <a
              href="https://app.dockase.com/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              app.dockase.com/developers
            </a>{" "}
            · Manage PAYG wallet in{" "}
            <Link
              href="/dashboard"
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              your API dashboard
            </Link>
            .
          </p>
        </div>

        {/* Signature 4-Segment Dockase Brand Spectrum Bar */}
        <div className="grid h-2.5 w-full grid-cols-4" aria-hidden="true">
          <div className="bg-[#0E2A6B]" />
          <div className="bg-[#2368EA]" />
          <div className="bg-[#2E7D74]" />
          <div className="bg-[#E5B75A]" />
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. EDITORIAL THESIS                                              */}
      {/* ================================================================ */}
      <section className="border-b border-border">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 py-16 sm:py-20 text-center">
          <h2 className="mx-auto max-w-3xl text-2xl sm:text-4xl font-semibold tracking-tight text-heading leading-tight">
            Stitching scrapers and generic models isn&rsquo;t an AI strategy.
            <br />
            <span className="text-accent">
              Build on verified legal infrastructure from day one.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
            Every response is wrapped in a clean{" "}
            <code className="font-mono text-xs text-heading">{"{ data, meta }"}</code>{" "}
            envelope with request IDs, deterministic verification, and
            pay-as-you-go metering — zero model training on your data.
          </p>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. THE FOUNDATION — 4 Split Product Showcases                    */}
      {/* ================================================================ */}
      <section className="border-b border-border">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 py-16 sm:py-24 space-y-12 sm:space-y-16">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Core Developer Primitives
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-heading leading-tight">
              Builders don&rsquo;t need five disconnected APIs. They need one
              foundation for private knowledge, verified case law, legal
              embeddings, and KYB.
            </h2>
          </div>

          {/* CARD 1: KNOWLEDGE-AS-A-STORE */}
          <article
            id="knowledge-stores"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-bg-raised shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-gold">
                      Knowledge-as-a-Store
                    </span>
                    <ScopeBadge scope="Global" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-heading leading-snug">
                    Your documents, OCR&rsquo;d, embedded, and queryable in minutes.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    Think S3 for RAG. Create an isolated knowledge store, upload
                    PDFs, scanned contracts, or internal policies, and query
                    them with page- and section-anchored citations — zero vector
                    DB ops or chunking pipelines to maintain.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["Contract Q&A", "Data Rooms", "Policy Copilots", "Underwriting"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-fill-subtle px-2.5 py-0.5 text-[11px] font-medium text-heading"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <div>
                  <Link
                    href="/docs#stores-create"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-xs sm:text-sm font-semibold text-heading transition-colors hover:bg-heading hover:text-white"
                  >
                    Explore Knowledge Stores →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-border bg-[#FAF4EB] p-5 sm:p-8 flex items-center">
                <div className="w-full min-w-0">
                  <CodeBlock
                    code={storeSnippet}
                    lang="bash"
                    title="POST /v1/stores/{id}/query"
                  />
                </div>
              </div>
            </div>
          </article>

          {/* CARD 2: JUDGMENT SEARCH & SPECTRA VERIFICATION */}
          <article
            id="legal-data"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-bg-raised shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="order-2 lg:order-1 lg:col-span-7 border-t lg:border-t-0 lg:border-r border-border bg-[#FAF4EB] p-5 sm:p-8 flex items-center">
                <div className="w-full min-w-0">
                  <CodeBlock
                    code={judgmentSnippet}
                    lang="bash"
                    title="POST /v1/judgments/search"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#2E7D74]">
                      Judgments &amp; Spectra
                    </span>
                    <ScopeBadge scope="Nigeria" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-heading leading-snug">
                    26,000+ Nigerian judgments — and citations that actually verify.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    Semantic search across Supreme Court and Court of Appeal
                    precedents, full citation graphs (followed, distinguished,
                    overruled), clean markdown statutes, and deterministic{" "}
                    <strong className="text-heading">Spectra verification</strong>{" "}
                    to stop hallucinated authorities cold.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/docs#search-judgments"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-xs sm:text-sm font-semibold text-heading transition-colors hover:bg-heading hover:text-white"
                  >
                    Search &amp; Verify Docs →
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 3: LEGAL-DOMAIN EMBEDDINGS */}
          <article
            id="embeddings"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-bg-raised shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                      Domain Embeddings
                    </span>
                    <ScopeBadge scope="Global" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-heading leading-snug">
                    Legal embeddings trained on real case law — OpenAI-compatible.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    Drop{" "}
                    <code className="font-mono text-xs text-heading">
                      amicus-embed-ng-v1
                    </code>{" "}
                    into your existing pgvector, Pinecone, or Qdrant pipeline.
                    Tuned for legal terminology, ratio decidendi, and statutory
                    interpretation so retrieval beats generic text embeddings.
                  </p>
                </div>
                <div>
                  <Link
                    href="/docs#embeddings"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-xs sm:text-sm font-semibold text-heading transition-colors hover:bg-heading hover:text-white"
                  >
                    Embeddings Reference →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-border bg-[#FAF4EB] p-5 sm:p-8 flex items-center">
                <div className="w-full min-w-0">
                  <CodeBlock
                    code={embeddingSnippet}
                    lang="bash"
                    title="POST /v1/embeddings"
                  />
                </div>
              </div>
            </div>
          </article>

          {/* CARD 4: COMPLIANCE & INSTANT KYB */}
          <article
            id="compliance"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-bg-raised shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="order-2 lg:order-1 lg:col-span-7 border-t lg:border-t-0 lg:border-r border-border bg-[#FAF4EB] p-5 sm:p-8 flex items-center">
                <div className="w-full min-w-0">
                  <CodeBlock
                    code={kybSnippet}
                    lang="bash"
                    title="POST /v1/kyb/assess"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-gold">
                      Compliance &amp; KYB
                    </span>
                    <ScopeBadge scope="Nigeria" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-heading leading-snug">
                    One call, one decision: CAC, TIN &amp; SCUML verified live.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    Built for fintech onboarding, lender underwriting, and B2B
                    account opening. Cross-check corporate status, directors,
                    tax registration, and AML/SCUML compliance — returning a
                    machine-readable{" "}
                    <strong className="text-heading">PASS / REVIEW / FAIL</strong>{" "}
                    verdict with structured reason codes.
                  </p>
                </div>
                <div>
                  <Link
                    href="/docs#kyb-assess"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-xs sm:text-sm font-semibold text-heading transition-colors hover:bg-heading hover:text-white"
                  >
                    KYB &amp; Verification Docs →
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. HOSTED REMOTE MCP CONNECTORS                                  */}
      {/* ================================================================ */}
      <section id="mcp" className="scroll-mt-24 border-b border-border">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                Hosted Remote MCP · Streamable HTTP
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-heading leading-tight">
                Plug Dockase straight into Claude, ChatGPT, Gemini, Cursor &amp; Kimi.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                No local Python scripts to maintain. Point any MCP-compatible AI
                assistant at{" "}
                <code className="font-mono text-xs text-heading">
                  https://mcp.dockase.com/mcp
                </code>{" "}
                with your{" "}
                <code className="font-mono text-xs text-heading">dk_...</code>{" "}
                key to unlock read-only, safety-annotated legal tools billed at
                standard REST rates.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {mcpTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-border bg-bg-raised p-3.5"
                  >
                    <code className="block font-mono text-xs font-semibold text-accent">
                      {tool.name}
                    </code>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {tool.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <CodeBlock
                code={mcpSnippet}
                lang="json"
                title="Remote MCP Config (Claude / Cursor / Kimi / Gemini CLI)"
              />
              <div className="rounded-2xl border border-border bg-bg-raised p-5 text-xs sm:text-sm text-muted leading-relaxed">
                <strong className="text-heading">Need an API key?</strong>{" "}
                Generate, view, regenerate, or revoke/delete your{" "}
                <code className="font-mono text-xs text-heading">dk_...</code>{" "}
                keys anytime inside{" "}
                <a
                  href="https://app.dockase.com/developers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  app.dockase.com/developers
                </a>
                . Every MCP call is rate-limited, audited, and billed cleanly to
                your developer wallet.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. QUICK ENDPOINT DIRECTORY                                      */}
      {/* ================================================================ */}
      <section className="border-b border-border">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 py-16 sm:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                Endpoints At A Glance
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-heading">
                Three suites, one key.
              </h2>
            </div>
            <Link
              href="/docs"
              className="text-sm font-semibold text-accent hover:text-accent-hover"
            >
              View full API reference →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {endpointSuites.map((suite) => (
              <div
                key={suite.id}
                className="rounded-2xl border border-border bg-bg-raised p-6 space-y-4"
              >
                <h3 className="text-base font-semibold text-heading">
                  {suite.title}
                </h3>
                <div className="space-y-3">
                  {suite.endpoints.map((ep) => (
                    <Link
                      key={ep.path}
                      href={ep.href}
                      className="block rounded-xl border border-border bg-fill-subtle/60 p-3.5 transition-colors hover:border-accent/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <MethodBadge method={ep.method} />
                        <ScopeBadge scope={ep.scope} />
                      </div>
                      <code className="mt-2 block truncate font-mono text-xs text-muted">
                        {ep.path}
                      </code>
                      <p className="mt-1 text-sm font-semibold text-heading">
                        {ep.name}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. CLOSING TRUST BAND (Dockase Deep Navy)                        */}
      {/* ================================================================ */}
      <section className="bg-[#0E2A6B] text-white">
        <div className="editorial-shell px-5 sm:px-8 lg:px-14 py-16 sm:py-24">
          <div className="max-w-2xl space-y-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Putting trust into legal infrastructure for builders and
              enterprises.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
              Create, regenerate, or delete your API keys inside{" "}
              <strong className="text-white">app.dockase.com/developers</strong>{" "}
              and make your first verified call in under 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="https://app.dockase.com/developers"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#E5B75A] px-7 py-3.5 text-center text-sm font-semibold text-[#0C1533] transition-opacity hover:opacity-90"
              >
                Manage Keys in app.dockase.com →
              </a>
              <Link
                href="/docs"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
