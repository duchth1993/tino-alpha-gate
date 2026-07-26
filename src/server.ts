import "./lib/error-capture";

import { existsSync, readFileSync } from "node:fs";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

type CryptoAgentPayload = {
  query: string;
  apiKey?: string;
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

function normalizeApiKey(value: string | null | undefined): string | null {
  if (!value) return null;
  const normalized = value.trim().replace(/^['"]|['"]$/g, "");
  return normalized ? normalized : null;
}

function resolveGeminiApiKey(explicitKey?: string | null): string | null {
  const candidates = [
    normalizeApiKey(explicitKey),
    normalizeApiKey(process.env.GEMINI_API_KEY),
    normalizeApiKey(process.env.GOOGLE_API_KEY),
    normalizeApiKey(process.env.GEMINI_KEY),
    normalizeApiKey(process.env.GEMINI_API_KEY_FILE),
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;

    const trimmedCandidate = candidate.trim().replace(/^['"]|['"]$/g, "");

    if (trimmedCandidate.includes("\\") || trimmedCandidate.includes("/") || trimmedCandidate.endsWith(".txt")) {
      const resolvedPath = trimmedCandidate;
      if (existsSync(resolvedPath)) {
        try {
          const content = readFileSync(resolvedPath, "utf8").trim();
          if (content) {
            return normalizeApiKey(content);
          }
        } catch {
          // Ignore and continue.
        }
      }
      continue;
    }

    return normalizeApiKey(trimmedCandidate);
  }

  return null;
}

async function handleCryptoAgentRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/crypto-agent" || request.method !== "POST") {
    return null;
  }

  try {
    const requestPayload = (await request.json()) as CryptoAgentPayload;
    const query = requestPayload.query?.trim() ?? "";
    const asset = requestPayload.asset;
    const marketData = requestPayload.marketData ?? [];

    const apiKey = resolveGeminiApiKey(requestPayload.apiKey);
    console.debug("crypto-agent request apiKey present:", Boolean(requestPayload.apiKey), "masked:", requestPayload.apiKey ? `${requestPayload.apiKey.slice(0, 4)}...` : "(none)");
    if (!apiKey) {
      const hasExplicitKey = !!requestPayload.apiKey?.trim();
      return Response.json(
        {
          reply:
            "Gemini API key is not available yet. Please configure the key in the environment or provide the requested file.",
          error: "Missing or unreadable Gemini API key",
          detail: hasExplicitKey
            ? "Gemini key was provided but could not be parsed. Paste the raw key string exactly, without extra quotes or whitespace."
            : "No Gemini key was provided in the request.",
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

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${prompt}\n\nReply in a concise, practical style.`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 220,
          },
        }),
      },
    );

    const payload = (await response.json()) as {
      error?: { message?: string };
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };

    if (!response.ok) {
      throw new Error(payload.error?.message ?? `Gemini request failed with status ${response.status}`);
    }

    const replyText = payload.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? null;
    if (!replyText) {
      throw new Error("Gemini did not return a completion");
    }

    return Response.json({ reply: replyText });

    return Response.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown server error";
    const isAuthIssue = /api key|401|403|unauthorized|forbidden/i.test(message);
    const isModelIssue = /model|404|not found|access/i.test(message);
    const detail = isAuthIssue
      ? "Please verify that the Gemini key is valid and has API access enabled."
      : isModelIssue
        ? "Please verify that the selected Gemini model is available for your account."
        : "Please try again in a moment.";

    console.error("Crypto agent API error", error);
    return Response.json(
      {
        reply: `The assistant could not complete the request. ${detail}`,
        error: message,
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
