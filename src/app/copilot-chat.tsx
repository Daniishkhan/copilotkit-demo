"use client";

import {
  CopilotChat,
  useComponent,
  useConfigureSuggestions,
} from "@copilotkit/react-core/v2";
import { useCallback, useEffect, useState } from "react";

type DadJokeState =
  | { status: "loading"; joke?: string }
  | { status: "ready"; joke: string }
  | { status: "error"; joke: string };

const fallbackJoke =
  "I tried to fetch a dad joke, but the request timed out. Guess it needed more cache flow. 🧢";

async function getDadJoke() {
  const response = await fetch("/api/dad-joke", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Dad joke API request failed");
  }

  const data = (await response.json()) as { joke?: string };
  return data.joke ?? fallbackJoke;
}

function DadJokeCard() {
  const [jokeState, setJokeState] = useState<DadJokeState>({
    status: "loading",
  });

  const fetchJoke = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setJokeState((current) => ({
        status: "loading",
        joke: current.joke,
      }));
    }

    try {
      const joke = await getDadJoke();
      setJokeState({
        status: "ready",
        joke,
      });
    } catch {
      setJokeState({
        status: "error",
        joke: fallbackJoke,
      });
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    void getDadJoke()
      .then((joke) => {
        if (isMounted) {
          setJokeState({ status: "ready", joke });
        }
      })
      .catch(() => {
        if (isMounted) {
          setJokeState({ status: "error", joke: fallbackJoke });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const isLoading = jokeState.status === "loading";

  return (
    <div className="my-3 max-w-xl overflow-hidden rounded-lg border border-yellow-300/30 bg-zinc-950 text-zinc-100 shadow-sm shadow-yellow-950/40">
      <div className="border-b border-yellow-300/20 bg-yellow-300 px-4 py-3 text-zinc-950">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em]">
              Dad Joke Dispatch
            </p>
            <h3 className="mt-1 text-lg font-black tracking-tight">
              Certified groan fuel
            </h3>
          </div>
          <div className="text-3xl" aria-hidden="true">
            🥸
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-3xl" aria-hidden="true">
            {isLoading ? "🛠️" : jokeState.status === "error" ? "🫠" : "🤣"}
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-100">
            {isLoading ? "Warming up the pun engine..." : jokeState.joke}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            Powered by icanhazdadjoke.com
          </p>
          <button
            type="button"
            onClick={() => void fetchJoke()}
            disabled={isLoading}
            className="rounded-full bg-yellow-300 px-4 py-2 text-sm font-bold text-zinc-950 transition hover:bg-yellow-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Loading..." : "Another one, dad"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LabCopilotChat() {
  useComponent({
    name: "showDadJoke",
    description:
      "Render a funny dad joke card. Use this whenever the user asks for a dad joke, joke, pun, laugh, or something funny.",
    render: DadJokeCard,
    agentId: "default",
  });

  useConfigureSuggestions({
    suggestions: [
      {
        title: "Summon a dad joke",
        message:
          "Show me a dad joke using the custom dad joke component. Make it gloriously silly.",
      },
    ],
    available: "always",
  });

  return (
    <CopilotChat
      agentId="default"
      className="h-full rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-50 shadow-sm shadow-black/20"
      labels={{
        modalHeaderTitle: "Dad Joke Lab",
        welcomeMessageText: "Need a professional-grade groan?",
        chatInputPlaceholder: "Ask for a dad joke...",
      }}
    />
  );
}
