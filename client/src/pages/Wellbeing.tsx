import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Brain, Zap, Heart, Sparkles, RefreshCcw } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Wellbeing() {
  const [mood, setMood] = useState<string | null>(null);

  const moods = [
    { emoji: "✨", label: "Great" },
    { emoji: "😊", label: "Good" },
    { emoji: "😐", label: "Okay" },
    { emoji: "😔", label: "Tired" },
    { emoji: "🤯", label: "Overwhelmed" },
  ];

  return (
    <MobileLayout>
      <div className="bg-indigo-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-indigo-100 text-indigo-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-indigo-900">Mind & Wellbeing</h1>
        </header>

        <main className="px-6 space-y-6 pb-24">
          {/* Overwhelmed Reset Button */}
          <Button className="w-full h-16 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow-lg shadow-red-200 border-0 flex items-center justify-center gap-3 animate-pulse">
            <Zap className="w-6 h-6 fill-white" />
            <div className="text-left">
              <p className="text-xs opacity-80 font-medium leading-none mb-1">Feeling stressed?</p>
              <p className="text-base font-bold leading-none uppercase tracking-wide">Overwhelmed Mode Reset</p>
            </div>
          </Button>

          <section>
            <h3 className="text-sm font-bold text-indigo-900 mb-3 px-1">How are you feeling?</h3>
            <div className="flex justify-between gap-2">
              {moods.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setMood(m.label)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-1 p-3 rounded-2xl transition-all",
                    mood === m.label ? "bg-indigo-600 text-white shadow-md scale-110" : "bg-white text-indigo-900 border border-indigo-100"
                  )}
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-[10px] font-medium">{m.label}</span>
                </button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-4">
             <Card className="border-indigo-100">
                <CardContent className="p-4 space-y-3">
                   <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                      <Brain className="w-5 h-5" />
                   </div>
                   <h4 className="text-sm font-bold">Calm Tools</h4>
                   <p className="text-[10px] text-indigo-600/70">Breathing, trigger notes & grounding.</p>
                </CardContent>
             </Card>
             <Card className="border-indigo-100">
                <CardContent className="p-4 space-y-3">
                   <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                      <Sparkles className="w-5 h-5" />
                   </div>
                   <h4 className="text-sm font-bold">Gratitude</h4>
                   <p className="text-[10px] text-amber-600/70">What are you thankful for today?</p>
                </CardContent>
             </Card>
          </div>

          <Card className="bg-indigo-900 text-white border-0">
             <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                   <Heart className="w-5 h-5 text-indigo-300 fill-indigo-300" />
                   <h4 className="font-bold italic">Morning Reflection</h4>
                </div>
                <p className="text-sm text-indigo-100/80 leading-relaxed mb-4">"I am exactly where I need to be, doing exactly what I can."</p>
                <Button variant="ghost" className="w-full text-indigo-300 text-xs border border-indigo-700 h-9 rounded-xl">Read Previous Logs</Button>
             </CardContent>
          </Card>
        </main>
      </div>
    </MobileLayout>
  );
}
