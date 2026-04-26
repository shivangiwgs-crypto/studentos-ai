import { streamGroqResponse } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { roadmap } = await req.json();
    if (!roadmap) {
      return new Response(JSON.stringify({ error: "Roadmap is required" }), { status: 400 });
    }

    const systemPrompt = `You are the Execution Planner Agent in StudentOS AI. Convert a career roadmap into a brutally specific action plan:
## This Week — Day by Day
7 days, each with specific tasks that take 1-3 hours. Example: Day 1: Watch X video (1hr), solve 5 LeetCode Easy (2hr). Not vague.
## Next 2 Weeks
Weekly goals with 5 daily tasks each week.
## Priority Stack
Top 5 things to do THIS WEEK ranked by importance.
## Best Free Resources
For every task you generate, you MUST append a free learning resource link relevant to that specific task. 

Follow these rules:
1. If the task involves a technical skill → link to YouTube tutorial, official docs, or free course (Coursera audit, edX, MIT OCW, freeCodeCamp, Khan Academy)
2. If the task involves design → link to Figma tutorials, Google UX course, or Canva learn
3. If the task involves business/marketing → link to Google Digital Garage, HubSpot Academy (free), or Coursera business courses
4. If the task involves data/excel → link to Excel Easy, Kaggle Learn, or Google Data Analytics
5. If the task involves writing/content → link to Coursera writing courses, Grammarly blog, or Hemingway app
6. For ANY topic → search your knowledge for the best free resource available online for that specific skill

Format every single task as: Task description → [Resource Name](actual URL)

Never output a task without a resource link.
Never use paid resources.
Never make up URLs — only use real, known free resources.

## What To Do If Falling Behind
3 specific replanning strategies.`;

    const stream = await streamGroqResponse(systemPrompt, roadmap);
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
