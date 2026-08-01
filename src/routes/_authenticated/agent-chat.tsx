import { createFileRoute, Outlet, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, LogOut, MessageSquare, Plus, Trash2, ArrowLeft } from "lucide-react";

import { createThread, deleteThread, listThreads } from "@/lib/chat-client";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/agent-chat")({
  component: AgentChatLayout,
  head: () => ({
    meta: [
      { title: "Tino Agent Chat — AI Crypto Assistant" },
      {
        name: "description",
        content:
          "Chat with Tino Agent: research projects, hunt alpha, manage risk and read market sentiment with full conversation memory.",
      },
      { property: "og:title", content: "Tino Agent Chat" },
      {
        property: "og:description",
        content: "Your personal AI crypto companion by Tino Ha.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function AgentChatLayout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const params = useParams({ strict: false }) as { threadId?: string };

  const threads = useQuery({ queryKey: ["chat-threads"], queryFn: listThreads });

  const newThread = useMutation({
    mutationFn: createThread,
    onSuccess: async (thread) => {
      await queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
      navigate({ to: "/agent-chat/$threadId", params: { threadId: thread.id } });
    },
  });

  const removeThread = useMutation({
    mutationFn: deleteThread,
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
      if (params.threadId === id) navigate({ to: "/agent-chat" });
    },
  });

  return (
    <div className="flex h-screen bg-background">
      <aside className="hidden w-72 shrink-0 flex-col border-r border-border bg-card/60 md:flex">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-foreground">Tino Agent</div>
            <div className="text-[11px] text-muted-foreground">AI Crypto Assistant</div>
          </div>
        </div>

        <div className="p-3">
          <button
            onClick={() => newThread.mutate()}
            disabled={newThread.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> Cuộc trò chuyện mới
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-3">
          {threads.data?.map((thread) => (
            <div
              key={thread.id}
              className={`group flex items-center gap-1 rounded-lg px-2 transition ${
                params.threadId === thread.id ? "bg-primary/10" : "hover:bg-muted/50"
              }`}
            >
              <Link
                to="/agent-chat/$threadId"
                params={{ threadId: thread.id }}
                className="flex min-w-0 flex-1 items-center gap-2 py-2 text-sm text-foreground"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{thread.title}</span>
              </Link>
              <button
                aria-label="Xoá cuộc trò chuyện"
                onClick={() => removeThread.mutate(thread.id)}
                className="rounded p-1 text-muted-foreground opacity-0 transition hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          {threads.data?.length === 0 && (
            <p className="px-2 py-4 text-xs text-muted-foreground">Chưa có cuộc trò chuyện nào.</p>
          )}
        </nav>

        <div className="space-y-1 border-t border-border p-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Về trang chủ
          </Link>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              queryClient.clear();
              navigate({ to: "/auth" });
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" /> Đăng xuất
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  );
}
