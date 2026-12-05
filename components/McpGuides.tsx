const SERVER_URL = "https://mcp.dockase.com/mcp";

interface Guide {
  id: string;
  name: string;
  badge: string;
  steps: { title: string; body: string }[];
  tryThis: string;
}

const GUIDES: Guide[] = [
  {
    id: "claude",
    name: "Claude",
    badge: "Recommended · verified",
    steps: [
      { title: "Open custom connectors", body: "In Claude, click Plugins in the left sidebar, then the Add button (top right) → Add custom connector." },
      { title: "Paste the server URL", body: `Enter ${SERVER_URL} and click Continue.` },
      { title: "Name and add", body: 'Name it "Dockase MCP". Sign-in method should read OAuth (Detected) and OAuth client Automatic registration (DCR) — leave both as detected, no keys to paste. Click Add.' },
      { title: "Authorize", body: 'On the Dockase consent screen, sign in and click Authorize Claude. You should see "Connected to Dockase MCP".' },
      { title: "Select it before you ask", body: "Start a new chat and select Dockase MCP from your plugins, then ask your question." },
    ],
    tryThis: "Using Dockase MCP, search for Nigerian Supreme Court authority on locus standi and give me the two strongest cases with citations.",
  },
  {
    id: "kimi",
    name: "Kimi",
    badge: "Verified live",
    steps: [
      { title: "Open custom plugins", body: "In Kimi, go to Plugins → Custom plugins. The plugin builder spins up automatically." },
      { title: "Give the builder the URL", body: `In the builder chat, paste the server URL: ${SERVER_URL}. Kimi builds the Dockase Legal plugin for you — just wait for it to finish.` },
      { title: "Install when prompted", body: "The builder prompts you to install the plugin it just built. Install Dockase Legal." },
      { title: "Connect your account", body: "After installing, open the plugin's Manage page and click Connect. Complete the Dockase sign-in and approve the read-only scopes." },
      { title: "Select it before you ask", body: "Turn the plugin on (the toggle beside it) before asking anything, then ask your question." },
    ],
    tryThis: "Using Dockase Legal, research whether a court can dismiss a suit for lack of locus standi at the interlocutory stage, with citations.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    badge: "Plugins · verified",
    steps: [
      { title: "Open Plugins", body: "In ChatGPT, click Plugins in the left sidebar, then the Add button (top right) → Add custom MCP server." },
      { title: "Fill in the server", body: `Name it "Dockase Legal", keep Connection on Server URL and enter ${SERVER_URL}. Set Authentication to OAuth — leave Advanced OAuth settings on the auto-discovered defaults.` },
      { title: "Approve and chat", body: "Sign in on the Dockase consent screen. Then start a chat and enable Dockase Legal from the + / plugin selector in the composer." },
    ],
    tryThis: "Using Dockase Legal, research the current CBN licensing steps for a payment service provider and list the official sources.",
  },
  {
    id: "cursor",
    name: "Cursor",
    badge: "Editor",
    steps: [
      { title: "Open your MCP config", body: "In Cursor, open Settings → MCP and edit .cursor/mcp.json." },
      { title: "Paste the Dockase server", body: "Paste the shared JSON config with your dk_ key, and save. Cursor connects immediately — editor clients use the key directly, no OAuth step." },
      { title: "Use it in chat", body: "Ask Cursor to search or verify Nigerian authorities with Dockase while you work." },
    ],
    tryThis: "Use Dockase to search for Supreme Court authority on striking out versus dismissal for want of jurisdiction.",
  },
  {
    id: "gemini",
    name: "Gemini",
    badge: "Verified · Developer Mode",
    steps: [
      { title: "Open Developer Mode", body: "In the Gemini app, open Developer Mode, then click Create new (or Connect to an MCP server)." },
      { title: "Paste the URL", body: `Enter ${SERVER_URL} and click Next. No name or client fields to fill in.` },
      { title: "Authorize with Dockase", body: "The Dockase consent screen opens — sign in and click Authorize Google." },
      { title: "Link your accounts", body: 'Back in Gemini, confirm "Link your Google Account and Dockase account" and click Connect.' },
      { title: "Choose the app and ask", body: 'In Developer Mode, select Dockase under "Choose an app" — the tool schemas tab shows all six tools. Now ask your question.' },
    ],
    tryThis: "Using Dockase Legal, find the CAMA 2020 sections governing a company's objects clause and quote the governing text.",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    badge: "API",
    steps: [
      { title: "Know the honest options", body: "DeepSeek's consumer chat has no MCP/connector support yet. Use Dockase inside an MCP-capable client running DeepSeek models, or call the API with function calling." },
      { title: "Register the Dockase tool", body: "Expose Dockase research as a DeepSeek tool using your dk_ key and the deepseek-chat model (function calling over the Dockase REST gateway)." },
      { title: "Build your flow", body: "DeepSeek calls Dockase when the question needs Nigerian law; you keep full control of the loop." },
    ],
    tryThis: "Ask your DeepSeek app for the elements of trespass to land under Nigerian law, using the Dockase tool.",
  },
];

export default function McpGuides() {
  return (
    <div className="mt-8 space-y-3">
      {GUIDES.map((g) => (
        <details
          key={g.id}
          className="group rounded-2xl border border-border bg-bg-raised/60"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
            <span className="text-sm font-semibold text-heading">
              {g.name}
              <span className="ml-2 rounded-full bg-fill-subtle px-2 py-0.5 text-[10px] font-medium text-muted">
                {g.badge}
              </span>
            </span>
            <span className="text-muted transition-transform group-open:rotate-90">→</span>
          </summary>
          <div className="border-t border-border px-4 py-4 sm:px-5">
            <ol className="space-y-3 text-sm">
              {g.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="shrink-0 font-mono text-xs text-accent">{i + 1}.</span>
                  <div className="min-w-0">
                    <span className="font-medium text-heading">{s.title}. </span>
                    <span className="leading-relaxed text-muted">{s.body}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-xl bg-fill-subtle p-3 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-heading">Try first: </span>
              {g.tryThis}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
