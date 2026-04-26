"use client";
import { useState } from "react";
import { Target, CalendarDays, Scale, Cpu } from "lucide-react";
import CareerAgent from "@/components/CareerAgent";
import ExecutionAgent from "@/components/ExecutionAgent";
import DecisionAgent from "@/components/DecisionAgent";

type Tab = "career" | "plan" | "decide";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("career");
  const [roadmap, setRoadmap] = useState("");
  const [actionPlan, setActionPlan] = useState("");
  const [dilemmaPrefill, setDilemmaPrefill] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-violet-200">
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <Cpu className="w-6 h-6 text-gray-800" />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-tight">StudentOS AI</h1>
              <p className="text-sm text-gray-500">Your personal OS for career growth</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-green-700">3 agents active</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveTab("career")}
            className={`flex-1 min-w-[150px] flex flex-col items-center gap-1.5 p-4 rounded-2xl border transition-all ${
              activeTab === "career"
                ? "bg-violet-50 border-violet-200 text-violet-700 shadow-sm"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            <Target className="w-6 h-6" />
            <span className="font-medium">Career tab</span>
            <span className="text-xs opacity-80">Where am I going?</span>
          </button>

          <button
            onClick={() => setActiveTab("plan")}
            className={`flex-1 min-w-[150px] flex flex-col items-center gap-1.5 p-4 rounded-2xl border transition-all ${
              activeTab === "plan"
                ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            <CalendarDays className="w-6 h-6" />
            <span className="font-medium">Plan tab</span>
            <span className="text-xs opacity-80">What do I do today?</span>
          </button>

          <button
            onClick={() => setActiveTab("decide")}
            className={`flex-1 min-w-[150px] flex flex-col items-center gap-1.5 p-4 rounded-2xl border transition-all ${
              activeTab === "decide"
                ? "bg-amber-50 border-amber-200 text-amber-700 shadow-sm"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            <Scale className="w-6 h-6" />
            <span className="font-medium">Decide tab</span>
            <span className="text-xs opacity-80">What should I choose?</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 p-6 md:p-8 shadow-sm">
          {activeTab === "career" && <CareerAgent onRoadmapGenerated={setRoadmap} />}
          {activeTab === "plan" && <ExecutionAgent prefillRoadmap={roadmap} onActionPlanGenerated={setActionPlan} />}
          {activeTab === "decide" && <DecisionAgent prefillDilemma={dilemmaPrefill} />}
        </div>

        {roadmap && activeTab === "career" && (
          <button
            onClick={() => setActiveTab("plan")}
            className="w-full mt-4 bg-blue-50 hover:bg-blue-100 text-blue-700 py-4 px-6 rounded-2xl border border-blue-200 font-medium transition-colors flex items-center justify-center gap-2"
          >
            Roadmap ready → Convert to Action Plan
          </button>
        )}

        {actionPlan && activeTab === "plan" && (
          <button
            onClick={() => {
              setDilemmaPrefill(`I have this action plan:\n\n${actionPlan}\n\nHelp me decide what to prioritize first.`);
              setActiveTab("decide");
            }}
            className="w-full mt-4 bg-amber-50 hover:bg-amber-100 text-amber-700 py-4 px-6 rounded-2xl border border-amber-200 font-medium transition-colors flex items-center justify-center gap-2"
          >
            🤔 Confused about priorities? Get help deciding →
          </button>
        )}
      </main>

      <footer className="text-center py-8 text-sm text-gray-400">
        Built with Groq AI + Claude · StudentOS AI
      </footer>
    </div>
  );
}
