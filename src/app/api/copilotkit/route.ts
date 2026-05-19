import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-5.4-mini",
  prompt:
    "You are the learning agent for an AG-UI lab. Keep answers concise and playful. " +
    "When the user asks for a dad joke, joke, pun, laugh, or something funny, call the showDadJoke tool.",
});

const copilotRuntime = new CopilotRuntime({
  agents: { default: builtInAgent },
});

export const POST = async (req: NextRequest) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime: copilotRuntime,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
};
