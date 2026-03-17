import { getOpenAIClient } from "./client";
import type { ToolCallResult } from "@/lib/types/chat";

type RunAgentResponseArgs = {
  instructions: string;
  message: string;
  conversationId?: string;
  previousResponseId?: string;
  tools?: unknown[];
  additionalInput?: unknown[];
};

export async function runAgentResponse(args: RunAgentResponseArgs) {
  const client = getOpenAIClient();

  if (!client) {
    return {
      responseId: undefined,
      outputText: "The demo is temporarily using a local fallback response.",
      toolCalls: [] as ToolCallResult[],
    };
  }

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    instructions: args.instructions,
    input: [
      {
        role: "user",
        content: [{ type: "input_text", text: args.message }],
      },
      ...((args.additionalInput ?? []) as []),
    ],
    previous_response_id: args.previousResponseId,
    tools: (args.tools ?? []) as [],
  });

  const toolCalls: ToolCallResult[] = [];
  for (const item of response.output ?? []) {
    if (item.type === "function_call") {
      toolCalls.push({
        callId: item.call_id,
        name: item.name,
        arguments: item.arguments,
      });
    }
  }

  return {
    responseId: response.id,
    outputText: response.output_text ?? "",
    toolCalls,
  };
}
