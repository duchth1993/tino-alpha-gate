import "./lib/error-capture";

import { readFileSync } from "node:fs";

import OpenAI from "openai";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

type CryptoAgentPayload = {
  query: string;
  asset: {
    id?: string;
    name?: string;
    symbol?: string;
    current_price?: number;
    price_change_percentage_24h?: number;
    market_cap?: number;
    total_volume?: number;
  } | null;
  marketData?: Array<{
    id?: string;
    name?: string;
    symbol?: string;
    current_price?: number;
    price_change_percentage_24h?: number;
    market_cap?: number;
    total_volume?: number;
  }>;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function resolveOpenAIApiKey(): string | null {
  const candidateKeys = [
    process.env.OPENAI_API_KEY,
    process.env.OPENAI_KEY,
    "d:\\Tino Ha 2025\\TINOHA\\Tino web\\openai-api-key.txt",
    "D:\\Tino Ha 2025\\TINOHA\\Tino web\\openai-api-key.txt",
    "d:/Tino Ha 2025/TINOHA/Tino web/openai-api-key.txt",
  ].filter((value): value is string => Boolean(value));

  for (const candidate of candidateKeys) {
    if (candidate.startsWith("sk-")) {
      return candidate.trim();
    }

    try {
      const content = readFileSync(candidate, "utf8").trim();
      if (content) {
        return content;
      }
    } catch {
      // Ignore and continue to the next candidate.
    }
  }

  return null;
}

async function handleCryptoAgentRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/crypto-agent" || request.method !== "POST") {
    return null;
  }

  try {
    const payload = (await request.json()) as CryptoAgentPayload;
    const query = payload.query?.trim() ?? "";
    const asset = payload.asset;
    const marketData = payload.marketData ?? [];

    const apiKey = resolveOpenAIApiKey();
    if (!apiKey) {
      return Response.json(
        {
          reply:
            "OpenAI API key is not available yet. Please configure the key in the environment or provide the requested file.",
        },
        { status: 500 },
      );
    }

    const assetSummary = asset
      ? `Selected asset: ${asset.name ?? asset.id ?? "unknown"} (${asset.symbol ?? ""}). Current price: ${asset.current_price ?? "n/a"}; 24h change: ${asset.price_change_percentage_24h ?? "n/a"}%; market cap: ${asset.market_cap ?? "n/a"}; volume: ${asset.total_volume ?? "n/a"}.`
      : "No specific asset selected yet.";

    const marketContext = marketData
      .slice(0, 5)
      .map((coin) => `${coin.name ?? coin.id ?? "coin"}: $${coin.current_price ?? "n/a"} (${coin.price_change_percentage_24h ?? 0}%)`)
      .join(" | ");

    const prompt = `You are Tino Agent, a pragmatic crypto research assistant.

User question: ${query}

Context:
- ${assetSummary}
- Market snapshot: ${marketContext || "No market snapshot provided."}

Give the user a concise answer with one practical takeaway, one risk note, and a clear recommendation. Keep it grounded in the provided market data and avoid overclaiming.`;

    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content:
            "You are a concise crypto assistant. Provide grounded, high-signal analysis, avoid hype, and include a short risk caveat.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 220,
    });

    const reply = completion.choices[0]?.message?.content?.trim() || "I couldn't generate a reply right now.";

    return Response.json({ reply });
  } catch (error) {
    console.error("Crypto agent API error", error);
    return Response.json(
      {
        reply:
          "The assistant could not complete the request. Please try again in a moment or verify the API key configuration.",
      },
      { status: 500 },
    );
  }
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const apiResponse = await handleCryptoAgentRequest(request);
    if (apiResponse) {
      return apiResponse;
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
