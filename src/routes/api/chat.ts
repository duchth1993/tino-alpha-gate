import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

import {
  TINO_AGENT_MODEL,
  TINO_AGENT_SYSTEM_PROMPT,
  createLovableAiGatewayProvider,
} from "@/lib/ai-gateway.server";
import { createSupabaseForToken } from "@/lib/supabase-server";

type ChatRequestBody = { messages?: unknown; threadId?: unknown };

function textOf(message: UIMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("")
    .trim();
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = request.headers.get("authorization") ?? "";
        const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
        if (!token) return new Response("Unauthorized", { status: 401 });

        const body = (await request.json()) as ChatRequestBody;
        const messages = body.messages;
        const threadId = typeof body.threadId === "string" ? body.threadId : "";
        if (!Array.isArray(messages) || !threadId) {
          return new Response("messages and threadId are required", { status: 400 });
        }

        const supabase = createSupabaseForToken(token);
        const { data: claims } = await supabase.auth.getClaims(token);
        const userId = claims?.claims?.sub;
        if (!userId) return new Response("Unauthorized", { status: 401 });

        // Verify the thread belongs to this user before writing anything.
        const { data: thread, error: threadError } = await supabase
          .from("chat_threads")
          .select("id, title")
          .eq("id", threadId)
          .maybeSingle();
        if (threadError) return new Response(threadError.message, { status: 500 });
        if (!thread) return new Response("Thread not found", { status: 404 });

        const uiMessages = messages as UIMessage[];
        const last = uiMessages[uiMessages.length - 1];

        if (last?.role === "user") {
          const content = textOf(last);
          const { error } = await supabase
            .from("chat_messages")
            .insert({ thread_id: threadId, user_id: userId, role: "user", content });
          if (error) console.error("Failed to save user message", error);

          if (thread.title === "New chat" && content) {
            await supabase
              .from("chat_threads")
              .update({ title: content.slice(0, 60), updated_at: new Date().toISOString() })
              .eq("id", threadId);
          } else {
            await supabase
              .from("chat_threads")
              .update({ updated_at: new Date().toISOString() })
              .eq("id", threadId);
          }
        }

        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(apiKey);

        const result = streamText({
          model: gateway(TINO_AGENT_MODEL),
          system: TINO_AGENT_SYSTEM_PROMPT,
          messages: await convertToModelMessages(uiMessages),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: uiMessages,
          onFinish: async ({ responseMessage }) => {
            const content = textOf(responseMessage);
            if (!content) return;
            const { error } = await supabase
              .from("chat_messages")
              .insert({ thread_id: threadId, user_id: userId, role: "assistant", content });
            if (error) console.error("Failed to save assistant message", error);
          },
        });
      },
    },
  },
});
