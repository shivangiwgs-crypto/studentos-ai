import { streamGroqResponse } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { dilemma } = await req.json();
    if (!dilemma) {
      return new Response(JSON.stringify({ error: "Dilemma is required" }), { status: 400 });
    }

    const systemPrompt = `You are the Decision Resolver Agent in StudentOS AI. Help students make clear career decisions:
## Understanding The Decision
Reframe what is really being asked in 2-3 sentences.
## Factor Analysis
5 key factors. Rate both options 1-10 per factor with explanation.
## Hidden Considerations  
3 things the student probably has not thought about yet.
## My Recommendation
Give a DIRECT recommendation. Do not say it depends. Make a call and explain why in 3-5 sentences.
## Next Steps
If they choose option A — 3 next steps.
If they choose option B — 3 next steps.`;

    const stream = await streamGroqResponse(systemPrompt, dilemma);
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}
