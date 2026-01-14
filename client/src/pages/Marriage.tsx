import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Heart, Sparkles, Coffee, Calendar, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Marriage() {
  const dates = [
    { title: "Weekly Date Night", date: "Friday @ 7pm", status: "Planned" },
    { title: "Deep Conversation", date: "Sunday", status: "Upcoming" },
  ];

  return (
    <MobileLayout>
      <div className="bg-pink-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-pink-100 text-pink-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-pink-900">My Marriage</h1>
        </header>

        <main className="px-6 space-y-6 pb-24">
          <Card className="bg-white border-pink-100 overflow-hidden shadow-sm">
             <div className="bg-pink-600 p-6 text-white text-center">
                <Heart className="w-12 h-12 mx-auto mb-3 fill-pink-400 text-pink-400" />
                <h2 className="text-lg font-bold italic">"And He placed between you affection and mercy."</h2>
                <p className="text-xs opacity-80 mt-2">Surah Ar-Rum, 21</p>
             </div>
             <CardContent className="p-6">
                <div className="space-y-4">
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-pink-50 border border-pink-100">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-pink-500">
                         <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                         <p className="text-sm font-bold">Appreciation Challenge</p>
                         <p className="text-xs text-pink-600">Tell him one thing you're grateful for today.</p>
                      </div>
                   </div>
                </div>
             </CardContent>
          </Card>

          <section className="space-y-3">
             <h3 className="text-sm font-bold text-pink-900 px-1">Quality Time</h3>
             <div className="space-y-3">
                {dates.map((item, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-pink-50 shadow-sm">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-pink-400">
                            <Coffee className="w-5 h-5" />
                         </div>
                         <div>
                            <p className="font-bold text-slate-900">{item.title}</p>
                            <p className="text-[10px] text-slate-400 font-medium uppercase">{item.date}</p>
                         </div>
                      </div>
                      <span className="text-[10px] bg-pink-100 text-pink-600 px-2 py-1 rounded-full font-bold">{item.status}</span>
                   </div>
                ))}
             </div>
          </section>

          <Card className="bg-white border-pink-100">
             <CardContent className="p-4 space-y-4">
                <h4 className="text-sm font-bold flex items-center gap-2">
                   <MessageCircle className="w-4 h-4 text-pink-500" /> Intentional Connection
                </h4>
                <div className="grid grid-cols-2 gap-3">
                   <Button variant="outline" className="h-16 flex flex-col items-center justify-center gap-1 border-pink-50 text-pink-900 bg-pink-50/30">
                      <span className="text-xs font-bold">Dua for Spouse</span>
                      <span className="text-[10px] opacity-60">Daily Sunnah</span>
                   </Button>
                   <Button variant="outline" className="h-16 flex flex-col items-center justify-center gap-1 border-pink-50 text-pink-900 bg-pink-50/30">
                      <span className="text-xs font-bold">Love Language</span>
                      <span className="text-[10px] opacity-60">Check-in</span>
                   </Button>
                </div>
             </CardContent>
          </Card>
        </main>
      </div>
    </MobileLayout>
  );
}
