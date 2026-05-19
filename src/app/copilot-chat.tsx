"use client";

import { CopilotChat, useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function LabCopilotChat() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Explain this loop",
        message:
          "In one paragraph, explain how this chat message travels through AG-UI and CopilotKit.",
      },
      {
        title: "Name the events",
        message:
          "List the AG-UI event types you expect to stream for a simple text response.",
      },
    ],
    available: "always",
  });

  return (
    <CopilotChat
      agentId="default"
      className="h-full rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-50 shadow-sm shadow-black/20"
      labels={{
        modalHeaderTitle: "AG-UI Lab",
        welcomeMessageText: "Ask the runtime what is happening.",
        chatInputPlaceholder: "Ask the built-in agent...",
      }}
    />
  );
}
