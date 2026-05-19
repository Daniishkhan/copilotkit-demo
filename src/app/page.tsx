import { LabCopilotChat } from "./copilot-chat";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 bg-zinc-950 text-zinc-50">
      <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-5 md:grid-cols-[280px_minmax(0,1fr)] md:px-6 md:py-6">
        <aside className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-5 shadow-sm shadow-black/20">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
                CopilotKit
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                Dad Joke Lab
              </h1>
            </div>
            <div className="space-y-3 text-sm leading-6 text-zinc-400">
              <p>Runtime endpoint: /api/copilotkit</p>
              <p>Agent: default BuiltInAgent</p>
              <p>Component: showDadJoke</p>
            </div>
          </div>
          <div className="mt-8 rounded-md border border-zinc-800 bg-black px-3 py-2 font-mono text-xs text-zinc-300">
            model=openai:gpt-5.4-mini
          </div>
        </aside>

        <div className="min-h-[720px] md:h-[calc(100vh-3rem)]">
          <LabCopilotChat />
        </div>
      </div>
    </main>
  );
}
