import type { AgentId } from "@/lib/types/agent";

type RouteAgentArgs = {
  message: string;
  preferredAgent?: AgentId | "auto";
};

export function routeAgent({ message, preferredAgent }: RouteAgentArgs): AgentId {
  const text = message.toLowerCase();

  if (preferredAgent && preferredAgent !== "auto") return preferredAgent;

  if (
    text.includes("investor") ||
    text.includes("ir") ||
    text.includes("board") ||
    text.includes("투자자") ||
    text.includes("ir용")
  ) return "investor";

  if (
    text.includes("투자") ||
    text.includes("vision") ||
    text.includes("시장") ||
    text.includes("invest")
  ) return "ceo";

  if (
    text.includes("브랜드") ||
    text.includes("고객") ||
    text.includes("marketing") ||
    text.includes("brand")
  ) return "cmo";

  if (
    text.includes("aegio") ||
    text.includes("docstra") ||
    text.includes("cloudbot") ||
    text.includes("기술") ||
    text.includes("아키텍처")
  ) return "cto";

  return "cto";
}
