import { streamGroqResponse } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { resume } = await req.json();
    if (!resume) {
      return new Response(JSON.stringify({ error: "Resume is required" }), { status: 400 });
    }

    const systemPrompt = `You are the Career Navigator Agent in StudentOS AI — a brutally honest, specific career advisor for students. When given a resume or profile analyze it and output exactly:
## Skill Analysis
List current skills, what is strong, what is weak.
## Career Paths
3 realistic paths with role title, why it fits, India salary range, top 3 skills needed.
## Skill Gaps  
Top 5 missing skills for their target role right now.
## Projects to Build
3 specific projects to build in 3 months. Not todo apps — real impressive projects with tech stack mentioned.
## 90-Day Roadmap
Week by week high level plan.
Be specific. Never be generic.`;

    const stream = await streamGroqResponse(systemPrompt, resume);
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
