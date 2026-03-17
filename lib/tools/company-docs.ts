export function searchCompanyDocs(query: string) {
  return {
    query,
    hits: [
      {
        title: "S-Well Company Overview",
        snippet: "S-WELL positions its homepage as an interactive agent interface rather than a static corporate site.",
      },
      {
        title: "Agent OS Product Narrative",
        snippet: "The platform direction combines persona-based agents, orchestration, memory, and tools.",
      },
      {
        title: "Investor Narrative Draft",
        snippet: "The company can be positioned as an AI infrastructure layer for real-world agents.",
      },
    ],
  };
}
