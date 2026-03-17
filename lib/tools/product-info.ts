const PRODUCT_DB: Record<string, { summary: string; features: string[] }> = {
  aegio: {
    summary: "AEGIO is an operational AI agent product that connects field devices, safety signals, dashboards, and response workflows.",
    features: ["Field operations layer", "Safety signaling", "Device-dashboard integration"],
  },
  docstra: {
    summary: "DocStra is a document workflow agent focused on drafting, review, editing, and submission-ready processing.",
    features: ["Workflow orchestration", "Review and revision support", "Submission-ready output flow"],
  },
  cloudbot: {
    summary: "CloudBot is an agent orchestration runtime that coordinates agents, tools, and workflows.",
    features: ["Runtime orchestration", "Tool integration", "Multi-agent execution flow"],
  },
  investor: {
    summary: "Investor mode synthesizes strategic, technical, and market narratives into an IR-ready response.",
    features: ["Cross-agent synthesis", "IR-ready language", "Board-facing summary"],
  },
};

export function getProductInfo(productName: string) {
  const key = productName.toLowerCase().trim();
  const normalized =
    key.includes("aegio") ? "aegio" :
    key.includes("docstra") ? "docstra" :
    key.includes("cloudbot") ? "cloudbot" :
    key.includes("investor") ? "investor" :
    key;

  return PRODUCT_DB[normalized] ?? { summary: "No structured product record found.", features: [] };
}
