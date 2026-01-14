import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Calendar, Moon, Users, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SeasonsEvents() {
  const events = [
    { name: "Ramadan 2026", date: "March 20", type: "islamic", color: "bg-emerald-50 text-emerald-700" },
    { name: "Eid-ul-Fitr", date: "April 19", type: "islamic", color: "bg-emerald-50 text-emerald-700" },
    { name: "Mom's Birthday", date: "Feb 15", type: "family", color: "bg-blue-50 text-blue-700" },
  ];

  return (
    <MobileLayout>
      <div className="bg-emerald-50/30 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-emerald-100 text-emerald-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-emerald-900">Seasons & Events</h1>
        </header>

        <main className="px-6 space-y-6 pb-24">
          <Card className="bg-white border-emerald-100 overflow-hidden">
             <CardHeader className="bg-emerald-900 text-white p-4">
                <CardTitle className="text-sm flex items-center gap-2">
                   <Moon className="w-4 h-4" /> Islamic Calendar
                </CardTitle>
             </CardHeader>
             <CardContent className="p-4">
                <div className="flex justify-between items-center mb-4">
                   <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Today's Date</p>
                      <p className="text-lg font-bold text-emerald-900">Rajab 24, 1447</p>
                   </div>
                   <div className="text-right">
                      <p className="text-xs text-slate-500">Gregorian</p>
                      <p className="text-sm font-medium">Jan 13, 2026</p>
                   </div>
                </div>
                <Button className="w-full bg-emerald-100 hover:bg-emerald-200 text-emerald-900 shadow-none border-0 h-9 rounded-xl text-xs font-bold uppercase tracking-widest">Activate Ramadan Mode</Button>
             </CardContent>
          </Card>

          <section className="space-y-3">
             <h3 className="text-sm font-bold text-emerald-900 px-1">Upcoming Events</h3>
             <div className="space-y-3">
                {events.map((event, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-emerald-50 shadow-sm">
                      <div className="flex items-center gap-4">
                         <div className={`w-10 h-10 rounded-xl ${event.color.split(' ')[0]} flex items-center justify-center`}>
                            {event.type === 'islamic' ? <Moon className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                         </div>
                         <div>
                            <p className="font-bold text-slate-900">{event.name}</p>
                            <p className="text-[10px] text-slate-400 font-medium uppercase">{event.type}</p>
                         </div>
                      </div>
                      <p className="text-sm font-bold text-slate-900">{event.date}</p>
                   </div>
                ))}
             </div>
          </section>

          <Card className="bg-white border-emerald-100">
             <CardContent className="p-4 space-y-4">
                <h4 className="text-sm font-bold flex items-center gap-2">
                   <RefreshCw className="w-4 h-4 text-emerald-500" /> Reviews & Resets
                </h4>
                <div className="grid grid-cols-2 gap-3">
                   <Button variant="outline" className="h-14 flex flex-col items-center justify-center gap-1 border-emerald-50 text-emerald-900">
                      <span className="text-xs font-bold">Weekly</span>
                      <span className="text-[10px] opacity-60">Review</span>
                   </Button>
                   <Button variant="outline" className="h-14 flex flex-col items-center justify-center gap-1 border-emerald-50 text-emerald-900">
                      <span className="text-xs font-bold">Monthly</span>
                      <span className="text-[10px] opacity-60">Reset</span>
                   </Button>
                </div>
             </CardContent>
          </Card>
        </main>
      </div>
    </MobileLayout>
  );
}
