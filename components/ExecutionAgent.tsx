"use client";
import { useState, useEffect } from "react";
import { Zap } from "lucide-react";
import StreamingOutput from "./StreamingOutput";

export default function ExecutionAgent({ prefillRoadmap, onActionPlanGenerated }: { prefillRoadmap: string, onActionPlanGenerated: (plan: string) => void }) {
  const [roadmap, setRoadmap] = useState(prefillRoadmap);
  const [output, setOutput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (prefillRoadmap) {
      setRoadmap(prefillRoadmap);
    }
  }, [prefillRoadmap]);

  const convertToPlan = async () => {
    if (!roadmap.trim()) return;
    setIsStreaming(true);
    setOutput("");

    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roadmap }),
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
      onActionPlanGenerated(fullText);
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="space-y-4">
      {prefillRoadmap && (
        <div className="bg-blue-50 text-blue-700 p-3 rounded-xl border border-blue-200 font-medium text-center text-sm mb-4">
          Roadmap loaded from Career Agent — ready to convert
        </div>
      )}
      <div className="flex flex-col space-y-2">
        <textarea
          className="w-full h-32 p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white text-black"
          placeholder="Paste your career roadmap here..."
          value={roadmap}
          onChange={(e) => setRoadmap(e.target.value)}
          disabled={isStreaming}
        />
        <button
          onClick={convertToPlan}
          disabled={!roadmap.trim() || isStreaming}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          {isStreaming ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Zap className="w-5 h-5" />
          )}
          Convert to action plan
        </button>
      </div>

      {(output || isStreaming) && <StreamingOutput text={output} isStreaming={isStreaming} />}
    </div>
  );
}
