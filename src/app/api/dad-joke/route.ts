import { NextResponse } from "next/server";

type DadJokeApiResponse = {
  id?: string;
  joke?: string;
  status?: number;
};

export const runtime = "nodejs";

export async function GET() {
  const response = await fetch("https://icanhazdadjoke.com/", {
    headers: {
      Accept: "application/json",
      "User-Agent": "ag-ui-lab (https://github.com/Daniishkhan/copilotkit-demo)",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json(
      { joke: "The dad joke API went out for milk. It should be back soon. 🥛" },
      { status: 502 },
    );
  }

  const data = (await response.json()) as DadJokeApiResponse;

  return NextResponse.json({
    id: data.id,
    joke:
      data.joke ??
      "I asked the API for a joke, but it gave me undefined. Classic dad move.",
  });
}
