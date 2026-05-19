# AG-UI Lab

A small learning project for exploring how CopilotKit, AG-UI, and Next.js App Router fit together.

The current app renders CopilotKit's built-in chat UI and lets the agent render a custom React component in the chat with `useComponent`. The custom component is a dad-joke card that calls a local Next.js API route, which proxies the free `icanhazdadjoke.com` API.

## Stack

- Next.js App Router in `src/app`
- React 19
- CopilotKit Runtime and React Core v2
- Built-in CopilotKit agent
- Node 24 via `.node-version`

## Local Setup

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```bash
OPENAI_API_KEY=your_openai_key_here
```

Run the app:

```bash
npm run dev
```

Open the local URL shown by Next.js, usually [http://localhost:3000](http://localhost:3000). If another Next dev server is already running, Next will choose the next open port.

## Current Flow

```txt
User asks for a dad joke
  -> CopilotChat sends the message and registered frontend tools to /api/copilotkit
  -> CopilotRuntime routes the request to the BuiltInAgent
  -> The model sees the showDadJoke frontend tool
  -> The model calls showDadJoke
  -> AG-UI streams the tool-call events back to the browser
  -> CopilotKit matches the tool call to useComponent
  -> DadJokeCard renders inline in the chat
  -> DadJokeCard fetches /api/dad-joke
  -> /api/dad-joke fetches a joke from icanhazdadjoke.com
```

## Important Files

- `src/app/layout.tsx` wraps the app in `CopilotKit` and imports the v2 CopilotKit styles.
- `src/app/api/copilotkit/route.ts` creates the `CopilotRuntime` and `BuiltInAgent`.
- `src/app/copilot-chat.tsx` renders `CopilotChat` and registers the `showDadJoke` component with `useComponent`.
- `src/app/api/dad-joke/route.ts` calls the free dad joke API.
- `src/app/page.tsx` provides the dark lab shell around the chat.

## Learning Notes

`useComponent` does not send the React component to the model. It registers a frontend tool name, description, and renderer. The agent sees the tool description and may decide to call that tool. When the AG-UI tool-call event returns to the browser, CopilotKit looks up the matching registered renderer and displays the React component inline.

In this version, the agent only decides to render `showDadJoke`. The React component does the joke fetch after it mounts.

## Useful Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```
