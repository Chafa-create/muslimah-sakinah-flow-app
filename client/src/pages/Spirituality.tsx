import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Moon, HeartHandshake, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Spirituality() {
  const [prayers, setPrayers] = useState([
    { name: "Fajr", done: true },
    { name: "Dhuhr", done: false },
    { name: "Asr", done: false },
    { name: "Maghrib", done: false },
    { name: "Isha", done: false },
  ]);

  const [dhikr, setDhikr] = useState(0);

  const togglePrayer = (index: number) => {
    const newPrayers = [...prayers];
    newPrayers[index].done = !newPrayers[index].done;
    setPrayers(newPrayers);
  };

  return (
    <MobileLayout>
      <div className="bg-emerald-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-emerald-100 text-emerald-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-emerald-900">Deen</h1>
        </header>

        <main className="px-6 space-y-6 pb-24">
          {/* Qur'an Tracker */}
          <Card className="bg-white border-emerald-100 shadow-sm">
             <CardContent className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                      <BookOpen className="w-5 h-5" />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-emerald-900">Qur’an Tracker</h4>
                      <p className="text-[10px] text-emerald-600/70">Surah Al-Baqarah, Ayat 142</p>
                   </div>
                </div>
                <Button variant="ghost" size="sm" className="text-xs h-8 text-emerald-600 font-bold uppercase tracking-widest">Update</Button>
             </CardContent>
          </Card>
          {/* Prayer Checklist */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100">
             <h2 className="font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <Moon className="w-5 h-5 text-emerald-500" /> Daily Prayers
             </h2>
             <div className="grid grid-cols-5 gap-2">
                {prayers.map((prayer, i) => (
                  <div key={prayer.name} className="flex flex-col items-center gap-2">
                     <div 
                       onClick={() => togglePrayer(i)}
                       className={cn(
                         "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300",
                         prayer.done ? "bg-emerald-500 text-white shadow-md" : "bg-emerald-50 text-emerald-300 border border-emerald-100"
                       )}
                     >
                       {prayer.done ? <CheckIcon /> : <div className="w-2 h-2 rounded-full bg-emerald-200" />}
                     </div>
                     <span className="text-[10px] font-medium text-emerald-900">{prayer.name}</span>
                  </div>
                ))}
             </div>
          </div>

          {/* Dhikr Counter */}
          <div className="bg-emerald-900 text-white rounded-2xl p-8 shadow-lg text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                 {/* Decorative pattern placeholder */}
                 <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
             </div>
             
             <h3 className="text-emerald-200 font-medium text-sm uppercase tracking-widest mb-2">Dhikr Counter</h3>
             <div className="text-6xl font-mono font-bold mb-6">{dhikr}</div>
             
             <Button 
               onClick={() => setDhikr(d => d + 1)}
               className="w-full h-16 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-xl font-medium border-b-4 border-emerald-950 active:border-b-0 active:translate-y-1 transition-all"
             >
               Tap to Count
             </Button>
             <div className="flex justify-center mt-4 gap-4">
                <button onClick={() => setDhikr(0)} className="text-emerald-400 text-xs hover:text-white">Reset</button>
             </div>
          </div>

          {/* Reflection Prompt */}
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100">
             <h2 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-emerald-500" /> Reflection
             </h2>
             <p className="text-sm text-emerald-800/70 mb-4 italic">"How did I connect with Allah today?"</p>
             <textarea 
               className="w-full p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 resize-none h-24"
               placeholder="Write your thoughts here..."
             />
          </div>
        </main>
      </div>
    </MobileLayout>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
