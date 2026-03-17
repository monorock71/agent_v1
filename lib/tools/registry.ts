import { getProductInfo } from "./product-info";
import { searchCompanyDocs } from "./company-docs";
import type { ToolCallResult } from "@/lib/types/chat";

export function getToolDefinitions() {
  return [
    {
      type: "function",
      name: "get_product_info",
      description: "Get structured product information for S-WELL products such as AEGIO, DocStra, and CloudBot.",
      parameters: {
        type: "object",
        properties: { productName: { type: "string" } },
        required: ["productName"],
        additionalProperties: false,
      },
    },
    {
      type: "function",
      name: "search_company_docs",
      description: "Search company documents or company knowledge for product, market, or strategy information.",
      parameters: {
        type: "object",
        properties: { query: { type: "string" } },
        required: ["query"],
        additionalProperties: false,
      },
    },
  ];
}

export async function runToolCall(call: ToolCallResult) {
  const parsed = typeof call.arguments === "string" ? JSON.parse(call.arguments || "{}") : call.arguments;

  if (call.name === "get_product_info") {
    return getProductInfo((parsed as { productName: string }).productName);
  }

  if (call.name === "search_company_docs") {
    return searchCompanyDocs((parsed as { query: string }).query);
  }

  return { ok: false, message: `Unknown tool: ${call.name}` };
}
