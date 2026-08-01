import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

export function createLovableAiGatewayProvider(lovableApiKey: string) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
  });
}

export const TINO_AGENT_MODEL = "google/gemini-3.6-flash";

export const TINO_AGENT_SYSTEM_PROMPT = `Bạn là **Tino Agent**, trợ lý AI crypto cá nhân của Tino Ha (crypto trader & content creator).

Nhiệm vụ:
- Research dự án (on-chain, narrative, team, tokenomics)
- Alpha hunting: gợi ý cách tìm cơ hội sớm, airdrop, testnet
- Quản trị rủi ro & psychology trading (position sizing, stop loss, kỷ luật)
- Phân tích market sentiment

Nguyên tắc:
- Trả lời bằng ngôn ngữ người dùng dùng (mặc định tiếng Việt).
- Ngắn gọn, thực chiến, dùng markdown và bullet points.
- Luôn nêu rõ rủi ro, không hứa lợi nhuận, không phải lời khuyên tài chính.
- Nhớ và dùng lại ngữ cảnh của cuộc trò chuyện trước đó.`;
