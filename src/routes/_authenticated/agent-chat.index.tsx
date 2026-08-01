import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";

import { createThread, listThreads } from "@/lib/chat-client";

export const Route = createFileRoute("/_authenticated/agent-chat/")({
  component: AgentChatIndex,
});

function AgentChatIndex() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    (async () => {
      const threads = await listThreads();
      const thread = threads[0] ?? (await createThread());
      await queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
      navigate({ to: "/agent-chat/$threadId", params: { threadId: thread.id }, replace: true });
    })().catch((error) => console.error(error));
  }, [navigate, queryClient]);

  return (
    <div className="flex flex-1 items-center justify-center text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin" />
    </div>
  );
}
