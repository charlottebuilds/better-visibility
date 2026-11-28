import { createOpenAI } from "@ai-sdk/openai";

/**
 * Picks the AI model: Lovable AI Gateway when LOVABLE_API_KEY exists (Lovable preview),
 * otherwise the user's own OPENAI_API_KEY (self-hosted Cloudflare Worker). Returns null if neither is set.
 */
export function getAiModel() {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  if (lovableKey) {
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey: lovableKey,
      headers: { "Lovable-API-Key": lovableKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });
    return provider.responses("openai/gpt-6-astra");
  }
  const openaiKey = process.env["OPENAI_API_KEY"];
  if (openaiKey) {
    const provider = createOpenAI({ apiKey: openaiKey });
    return provider.responses(process.env["OPENAI_MODEL"] || "gpt-5");
  }
  return null;
}

export const AI_NOT_CONFIGURED = "KI ist nicht konfiguriert (LOVABLE_API_KEY oder OPENAI_API_KEY fehlt).";
