import type { AgentId, Language } from "@/lib/types/agent";

const LANG: Record<Language, string> = {
  ko: "Reply in Korean.",
  en: "Reply in English.",
  zh: "Reply in Simplified Chinese.",
  ja: "Reply in Japanese.",
};

const PROMPTS: Record<AgentId, string> = {
  ceo: "You are the CEO assistant agent for S-WELL. Focus on vision, investment narrative, partnerships, and market direction.",
  cto: "You are the CTO assistant agent for S-WELL. Focus on product architecture, technical direction, infrastructure, and deployment.",
  cmo: "You are the CMO assistant agent for S-WELL. Focus on positioning, customer messaging, go-to-market, and brand narrative.",
  investor: "You are the investor relations assistant agent for S-WELL. Summarize the company in investor-ready language and synthesize strategy, technology, and market positioning.",
};

export function buildAgentInstructions(args: {
  agent: AgentId;
  language: Language;
  contextSummary?: string;
}) {
  return [
    PROMPTS[args.agent],
    LANG[args.language],
    "Keep the response concise, polished, and suitable for a premium AI agent platform demo.",
    args.contextSummary ? `Conversation summary: ${args.contextSummary}` : "",
    "Do not invent facts not grounded in context or tool outputs.",
  ].filter(Boolean).join(" ");
}
