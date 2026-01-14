import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Droplets, Check } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function Cleaning() {
  const [rooms, setRooms] = useState([
    { name: "Kitchen", tasks: ["Dishes", "Counters", "Floor"], progress: 33 },
    { name: "Living Room", tasks: ["Tidy Up", "Vacuum"], progress: 0 },
    { name: "Bathroom", tasks: ["Sink", "Mirror", "Toilet"], progress: 100 },
    { name: "Bedroom", tasks: ["Make Bed", "Put away clothes"], progress: 50 },
  ]);

  return (
    <MobileLayout>
      <div className="bg-blue-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-blue-100 text-blue-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-blue-900">Cleaning Routine</h1>
        </header>

        <main className="px-6 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100 text-center">
             <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <Droplets className="w-10 h-10" />
             </div>
             <h2 className="font-display font-bold text-lg text-blue-900">Keep it Sparkly</h2>
             <p className="text-sm text-blue-700/60 mt-1">"Cleanliness is half of faith."</p>
          </div>

          <div className="space-y-4">
            {rooms.map((room) => (
              <div key={room.name} className="bg-white rounded-xl p-5 shadow-sm border border-blue-50">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-blue-950">{room.name}</h3>
                  <span className="text-xs font-medium text-blue-400">{room.progress}%</span>
                </div>
                <Progress value={room.progress} className="h-2 bg-blue-50" indicatorClassName="bg-blue-400" />
                <div className="mt-4 space-y-2">
                   {room.tasks.map((task, i) => (
                     <div key={i} className="flex items-center gap-3 text-sm text-blue-900/80">
                        <div className={cn("w-4 h-4 rounded-full border border-blue-200 flex items-center justify-center", room.progress > 0 && i === 0 ? "bg-blue-400 border-blue-400" : "")}>
                           {room.progress > 0 && i === 0 && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className={room.progress > 0 && i === 0 ? "line-through opacity-50" : ""}>{task}</span>
                     </div>
                   ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </MobileLayout>
  );
}
