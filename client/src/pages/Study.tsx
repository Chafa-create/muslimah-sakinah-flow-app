import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Play, Clock, Book } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Study() {
  return (
    <MobileLayout>
      <div className="bg-purple-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-purple-100 text-purple-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-purple-900">Personal Growth</h1>
        </header>

        <main className="px-6 space-y-6">
          {/* Timer Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 text-center">
             <div className="w-32 h-32 rounded-full border-4 border-purple-100 flex items-center justify-center mx-auto mb-4 relative">
                <div className="absolute inset-0 border-4 border-purple-400 rounded-full border-t-transparent animate-spin-slow" style={{ animationDuration: '3s' }} />
                <div className="text-3xl font-mono font-bold text-purple-900">25:00</div>
             </div>
             <div className="flex justify-center gap-4">
               <Button className="bg-purple-500 hover:bg-purple-600 text-white rounded-full px-8">
                  <Play className="w-4 h-4 mr-2" fill="currentColor" /> Start Focus
               </Button>
             </div>
          </div>

          <div>
             <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
               <Book className="w-5 h-5 text-purple-500" /> Current Topics
             </h3>
             <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl border border-purple-50 shadow-sm flex justify-between items-center">
                   <div>
                      <p className="font-medium text-purple-900">Tafseer of Surah Al-Kahf</p>
                      <p className="text-xs text-purple-600/70">Week 2 of 4</p>
                   </div>
                   <Button variant="ghost" size="icon" className="text-purple-300">
                      <Play className="w-4 h-4" />
                   </Button>
                </div>
                <div className="bg-white p-4 rounded-xl border border-purple-50 shadow-sm flex justify-between items-center">
                   <div>
                      <p className="font-medium text-purple-900">UX Design Course</p>
                      <p className="text-xs text-purple-600/70">Chapter 3: Research</p>
                   </div>
                   <Button variant="ghost" size="icon" className="text-purple-300">
                      <Play className="w-4 h-4" />
                   </Button>
                </div>
             </div>
          </div>
        </main>
      </div>
    </MobileLayout>
  );
}
