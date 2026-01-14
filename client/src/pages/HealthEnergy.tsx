import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Activity, Footprints, Moon, Droplets, HeartPulse, Calendar } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function HealthEnergy() {
  return (
    <MobileLayout>
      <div className="bg-rose-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-rose-100 text-rose-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-rose-900">Health & Energy</h1>
        </header>

        <main className="px-6 space-y-6 pb-24">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white border-rose-100">
              <CardHeader className="p-4 pb-0">
                <CardTitle className="text-xs uppercase tracking-wider text-rose-400">Steps</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">6,432</span>
                  <span className="text-[10px] text-slate-400">/ 10k</span>
                </div>
                <Progress value={64} className="h-1 mt-2 bg-rose-50" indicatorClassName="bg-rose-400" />
              </CardContent>
            </Card>
            <Card className="bg-white border-rose-100">
              <CardHeader className="p-4 pb-0">
                <CardTitle className="text-xs uppercase tracking-wider text-blue-400">Water</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">5</span>
                  <span className="text-[10px] text-slate-400">/ 8 glasses</span>
                </div>
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4,5].map(i => <div key={i} className="w-2 h-4 bg-blue-400 rounded-sm" />)}
                  {[1,2,3].map(i => <div key={i} className="w-2 h-4 bg-blue-50 rounded-sm border border-blue-100" />)}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white border-rose-100 overflow-hidden">
             <div className="bg-rose-900 p-4 text-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Cycle Tracker</span>
                </div>
                <span className="text-xs opacity-80">Day 14 - Ovulation Phase</span>
             </div>
             <CardContent className="p-4 space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-rose-50">
                   <span className="text-sm">Period Starts in</span>
                   <span className="font-bold text-rose-600">12 Days</span>
                </div>
                <Button variant="outline" className="w-full text-xs h-8 border-rose-100 text-rose-900 hover:bg-rose-50">Log Symptoms</Button>
                <Button variant="ghost" className="w-full text-[10px] h-6 text-rose-400 uppercase tracking-widest">Switch to Postpartum Mode</Button>
             </CardContent>
          </Card>

          <section className="space-y-3">
             <h3 className="text-sm font-bold text-rose-900 px-1">Today's Routine</h3>
             <Card className="bg-white border-rose-100">
                <CardContent className="p-0">
                   {[
                     { icon: Activity, label: "Morning Workout (Yoga)", time: "15 min" },
                     { icon: Moon, label: "Sleep Routine", time: "Starts @ 10pm" }
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between p-4 border-b last:border-0 border-rose-50">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                              <item.icon className="w-4 h-4" />
                           </div>
                           <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <span className="text-xs text-rose-400">{item.time}</span>
                     </div>
                   ))}
                </CardContent>
             </Card>
          </section>
        </main>
      </div>
    </MobileLayout>
  );
}
