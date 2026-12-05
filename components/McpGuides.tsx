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
    badge: "Recommended",
    steps: [
      { title: "Add the connector", body: `In Claude, open Customize → Connectors → Add custom connector (firm admins: Organization settings → Connectors). Name it "Dockase Legal" and paste the server URL: ${SERVER_URL}.` },
      { title: "Sign in with Dockase", body: "Click Connect. A Dockase page opens — sign in and approve the read-only scopes. That approval is the only credential step; no API key to copy." },
      { title: "Ask a real question", body: "Start a chat with the connector on. Claude now researches and verifies Nigerian law directly." },
    ],
    tryThis: "Use Dockase to verify the citations in this passage: …",
  },
  {
    id: "kimi",
    name: "Kimi",
    badge: "Verified live",
    steps: [
      { title: "Open the Plugin builder", body: `In Kimi, go to Plugins → Plugin builder and give it the server URL: ${SERVER_URL}. Kimi assembles the Dockase Legal plugin automatically.` },
      { title: "Install your plugin", body: "Open Plugins → Custom → Created by me, and install Dockase Legal." },
      { title: "Authorize with Dockase", body: "Complete the Dockase sign-in and approve the read-only scopes. No key pasting, nothing running on your machine." },
    ],
    tryThis: "Using Dockase Legal, research whether a court can dismiss a suit for lack of locus standi at the interlocutory stage, with citations.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    badge: "Developer mode",
    steps: [
      { title: "Enable Developer mode", body: "In ChatGPT, open Settings → Connectors → Advanced and switch on Developer mode." },
      { title: "Add the server", body: `Add a custom MCP server: name it "Dockase Legal", enter ${SERVER_URL}, and choose OAuth as the authentication.` },
      { title: "Approve and chat", body: "Sign in on the Dockase consent screen, then start a chat with Dockase Legal enabled." },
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
    badge: "CLI + SDK",
    steps: [
      { title: "Add the MCP server", body: `In Gemini CLI or Antigravity, add a remote MCP server with the URL ${SERVER_URL} and your dk_ key as the Authorization Bearer header (the shared JSON config).` },
      { title: "Or use the SDK", body: "Building your own app? The google-genai Python snippet (above) registers Dockase as a live tool via function calling." },
      { title: "Test with a real query", body: "Ask Gemini a Nigerian legal question and watch it call Dockase." },
    ],
    tryThis: "Use Dockase to find the CAMA 2020 sections on a company's objects clause.",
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
