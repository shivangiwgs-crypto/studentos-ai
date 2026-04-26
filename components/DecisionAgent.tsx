"use client";
import { useState, useEffect } from "react";
import { Scale } from "lucide-react";
import StreamingOutput from "./StreamingOutput";

export default function DecisionAgent({ prefillDilemma }: { prefillDilemma?: string }) {
  const [dilemma, setDilemma] = useState(prefillDilemma || "");
  const [output, setOutput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (prefillDilemma) {
      setDilemma(prefillDilemma);
    }
  }, [prefillDilemma]);

  const predefinedDilemmas = [
    "Should I do internship or build my own project?",
    "Should I learn DSA or full stack development first?",
    "Should I take unpaid startup or paid corporate internship?",
    "Should I focus on competitive coding or development?"
  ];

  const decide = async () => {
    if (!dilemma.trim()) return;
    setIsStreaming(true);
    setOutput("");

    try {
      const res = await fetch("/api/decide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dilemma }),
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
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {predefinedDilemmas.map((d, i) => (
          <button
            key={i}
            onClick={() => setDilemma(d)}
            className="text-left p-3 text-sm bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl transition-colors"
          >
            {d}
          </button>
        ))}
      </div>
      <div className="flex flex-col space-y-2">
        <textarea
          className="w-full h-32 p-4 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none resize-none bg-white text-black"
          placeholder="Describe your career dilemma..."
          value={dilemma}
          onChange={(e) => setDilemma(e.target.value)}
          disabled={isStreaming}
        />
        <button
          onClick={decide}
          disabled={!dilemma.trim() || isStreaming}
          className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          {isStreaming ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Scale className="w-5 h-5" />
          )}
          Help me decide
        </button>
      </div>

      {(output || isStreaming) && <StreamingOutput text={output} isStreaming={isStreaming} />}
    </div>
  );
}
