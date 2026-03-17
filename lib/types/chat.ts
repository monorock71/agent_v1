import type { AgentId, Language } from "./agent";

export type ChatRequestBody = {
  sessionId?: string;
  conversationId?: string;
  preferredAgent?: AgentId | "auto";
  message: string;
  language?: Language;
  mode?: "auto" | "manual";
};

export type ToolCallResult = {
  callId: string;
  name: string;
  arguments: unknown;
};
