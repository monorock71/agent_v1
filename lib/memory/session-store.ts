import type { AgentId, Language } from "@/lib/types/agent";

type SessionRecord = {
  sessionId: string;
  conversationId: string;
  activeAgent: AgentId;
  language: Language;
  turns: { user: string; assistant: string; agent: AgentId }[];
};

const memoryStore = new Map<string, SessionRecord>();

export async function createConversationIfNeeded(args: {
  sessionId?: string;
  conversationId?: string;
  preferredAgent?: AgentId | "auto";
  language: Language;
}) {
  const sessionId = args.sessionId ?? `sess_${crypto.randomUUID()}`;
  const conversationId = args.conversationId ?? `conv_${crypto.randomUUID()}`;

  if (!memoryStore.has(sessionId)) {
    memoryStore.set(sessionId, {
      sessionId,
      conversationId,
      activeAgent: args.preferredAgent && args.preferredAgent !== "auto" ? args.preferredAgent : "cto",
      language: args.language,
      turns: [],
    });
  }

  return memoryStore.get(sessionId)!;
}

export async function getConversationContext(sessionId: string) {
  const record = memoryStore.get(sessionId);
  if (!record || record.turns.length === 0) return { summary: "" };

  const recent = record.turns.slice(-6);
  return {
    summary: recent.map((turn) => `[${turn.agent}] U:${turn.user} A:${turn.assistant}`).join(" | "),
  };
}

export async function saveConversationTurn(args: {
  sessionId: string;
  conversationId: string;
  agent: AgentId;
  userMessage: string;
  assistantMessage: string;
  language: Language;
}) {
  const record = memoryStore.get(args.sessionId);
  if (!record) return;

  record.activeAgent = args.agent;
  record.language = args.language;
  record.turns.push({
    user: args.userMessage,
    assistant: args.assistantMessage,
    agent: args.agent,
  });
}
