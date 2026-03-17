import { NextResponse } from "next/server";
import { routeAgent } from "@/lib/agents/router";
import { buildAgentInstructions } from "@/lib/agents/instructions";
import { getToolDefinitions, runToolCall } from "@/lib/tools/registry";
import { createConversationIfNeeded, getConversationContext, saveConversationTurn } from "@/lib/memory/session-store";
import { runAgentResponse } from "@/lib/openai/responses";
import { runInvestorOrchestrator } from "@/lib/agents/orchestrator";
import type { ChatRequestBody } from "@/lib/types/chat";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatRequestBody;

    if (!body.message?.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const session = await createConversationIfNeeded({
      sessionId: body.sessionId,
      conversationId: body.conversationId,
      preferredAgent: body.preferredAgent,
      language: body.language ?? "ko",
    });

    const activeAgent = routeAgent({
      message: body.message,
      preferredAgent: body.mode === "manual" ? body.preferredAgent : "auto",
    });

    let finalReply = "";
    let usedTools: string[] = [];
    let handoff = false;

    if (activeAgent === "investor") {
      const orchestration = await runInvestorOrchestrator({
        message: body.message,
        language: body.language ?? "ko",
      });
      finalReply = orchestration.reply;
      usedTools = orchestration.usedTools;
      handoff = orchestration.handoff;
    } else {
      const context = await getConversationContext(session.sessionId);
      const instructions = buildAgentInstructions({
        agent: activeAgent,
        language: body.language ?? "ko",
        contextSummary: context.summary,
      });

      const firstPass = await runAgentResponse({
        instructions,
        message: body.message,
        conversationId: session.conversationId,
        tools: getToolDefinitions(),
      });

      finalReply = firstPass.outputText;
      usedTools = [];

      if (firstPass.toolCalls.length > 0) {
        const toolResults = [];

        for (const call of firstPass.toolCalls) {
          const result = await runToolCall(call);
          usedTools.push(call.name);
          toolResults.push({
            type: "function_call_output",
            call_id: call.callId,
            output: JSON.stringify(result),
          });
        }

        const secondPass = await runAgentResponse({
          instructions,
          message: body.message,
          conversationId: session.conversationId,
          previousResponseId: firstPass.responseId,
          additionalInput: toolResults,
        });

        finalReply = secondPass.outputText || finalReply;
      }
    }

    await saveConversationTurn({
      sessionId: session.sessionId,
      conversationId: session.conversationId,
      agent: activeAgent,
      userMessage: body.message,
      assistantMessage: finalReply,
      language: body.language ?? "ko",
    });

    return NextResponse.json({
      sessionId: session.sessionId,
      conversationId: session.conversationId,
      activeAgent,
      reply: finalReply,
      usedTools,
      handoff,
    });
  } catch (error) {
    console.error("/api/chat error:", error);
    return NextResponse.json({
      reply: "The demo is temporarily using a local fallback response.",
      activeAgent: "cto",
      usedTools: [],
      handoff: false,
    });
  }
}
