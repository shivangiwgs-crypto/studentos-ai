"use client";
import { useState } from "react";
import { Target } from "lucide-react";
import StreamingOutput from "./StreamingOutput";

export default function CareerAgent({ onRoadmapGenerated }: { onRoadmapGenerated: (r: string) => void }) {
  const [resume, setResume] = useState("");
  const [output, setOutput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const analyzeProfile = async () => {
    if (!resume.trim()) return;
    setIsStreaming(true);
    setOutput("");
    setIsFinished(false);

    try {
      const res = await fetch("/api/career", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume }),
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setOutput(fullText);
      }
      
      setIsFinished(true);
      onRoadmapGenerated(fullText);
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-2">
        <textarea
          className="w-full h-32 p-4 border border-violet-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none resize-none bg-white text-black"
          placeholder="Paste your resume here, or describe yourself: I am a 2nd year CS student who knows Python and basic React..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          disabled={isStreaming}
        />
        <button
          onClick={analyzeProfile}
          disabled={!resume.trim() || isStreaming}
          className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white py-3 px-6 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          {isStreaming ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Target className="w-5 h-5" />
          )}
          Analyse my profile
        </button>
      </div>

      {(output || isStreaming) && <StreamingOutput text={output} isStreaming={isStreaming} />}
      
      {isFinished && (
        <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 font-medium text-center mt-4">
          Roadmap ready! Go to Plan tab
        </div>
      )}
    </div>
  );
}
