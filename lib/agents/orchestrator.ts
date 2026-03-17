import { buildAgentInstructions } from "./instructions";
import { runAgentResponse } from "@/lib/openai/responses";
import type { Language } from "@/lib/types/agent";

export async function runInvestorOrchestrator(args: {
  message: string;
  language: Language;
}) {
  const cto = await runAgentResponse({
    instructions: buildAgentInstructions({ agent: "cto", language: args.language }),
    message: `Summarize the technical/product perspective for this request: ${args.message}`,
  });

  const cmo = await runAgentResponse({
    instructions: buildAgentInstructions({ agent: "cmo", language: args.language }),
    message: `Summarize the market/brand perspective for this request: ${args.message}`,
  });

  const investor = await runAgentResponse({
    instructions: buildAgentInstructions({ agent: "investor", language: args.language }),
    message: [
      "Combine the following into one investor-ready response.",
      `User request: ${args.message}`,
      `[CTO summary] ${cto.outputText}`,
      `[CMO summary] ${cmo.outputText}`,
    ].join("\n"),
  });

  return {
    reply: investor.outputText || "The demo is temporarily using a local fallback response.",
    usedTools: [],
    handoff: true,
  };
}
