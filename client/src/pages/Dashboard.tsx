import MobileLayout from "@/components/MobileLayout";
import SectionCard from "@/components/SectionCard";
import { CheckSquare, Sparkles, Utensils, Baby, Moon, Briefcase, Activity, Brain, Calendar, Heart, ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import headerBg from "@assets/generated_images/soft_sage_green_watercolor_texture.png";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Dashboard() {
  const [showApp, setShowApp] = useState(false);

  const sections = [
    { title: "Today's Tasks", icon: CheckSquare, color: "bg-orange-100", href: "/tasks", desc: "Focus & Priorities" },
    { title: "Deen", icon: Moon, color: "bg-emerald-100", href: "/spirituality", desc: "Qur’an & Ibadah" },
    { title: "My Marriage", icon: Heart, color: "bg-pink-100", href: "/marriage", desc: "Affection & Mercy" },
    { title: "Wellbeing", icon: Brain, color: "bg-indigo-100", href: "/wellbeing", desc: "Mind & Emotions" },
    { title: "Health", icon: Activity, color: "bg-rose-100", href: "/health", desc: "Energy & Flow" },
    { title: "Work & Study", icon: Briefcase, color: "bg-slate-100", href: "/work", desc: "Growth & Admin" },
    { title: "Kids", icon: Baby, color: "bg-yellow-100", href: "/kids", desc: "Activities" },
    { title: "Cleaning", icon: Sparkles, color: "bg-blue-100", href: "/cleaning", desc: "Tidy Home" },
    { title: "Cooking", icon: Utensils, color: "bg-green-100", href: "/cooking", desc: "Meal Plans" },
    { title: "Seasons", icon: Calendar, color: "bg-teal-50", href: "/seasons", desc: "Events & Resets" },
  ];

  if (!showApp) {
    return (
      <div className="min-h-screen bg-background font-sans text-foreground flex justify-center bg-neutral-100 overflow-y-auto">
        <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col pb-20">
          {/* Landing Page Content */}
          <div className="relative h-64 overflow-hidden rounded-b-[3rem]">
            <img src={headerBg} className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
              <span className="text-4xl mb-2">🌙</span>
              <h1 className="text-3xl font-display font-bold leading-tight">The Muslimah Sakinah Flow App</h1>
              <p className="mt-2 text-sm font-medium opacity-90">Organize your life with calm, clarity, and connection to Allah</p>
            </div>
          </div>

          <div className="px-8 py-10 space-y-12">
            {/* Intro */}
            <section className="text-center">
              <p className="text-muted-foreground leading-relaxed italic">
                "A gentle life organization system designed for Muslim women who want structure without pressure, productivity without guilt, and a heart anchored in Allah."
              </p>
            </section>

            {/* The Problem */}
            <section className="space-y-4">
              <h2 className="text-xl font-display font-bold text-primary flex items-center gap-2">
                <span className="text-2xl">🌸</span> The Problem
              </h2>
              <div className="space-y-3">
                {[
                  "Mind feels overloaded",
                  "Tasks live in your head",
                  "Spiritual goals get pushed aside",
                  "Crave sakinah, not hustle"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-300 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold pt-2">You don’t need to do more. You need a flow that brings peace.</p>
            </section>

            {/* The Solution */}
            <section className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10 space-y-4">
              <h2 className="text-xl font-display font-bold text-primary flex items-center gap-2">
                <span className="text-2xl">🌿</span> The Solution
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A calm, faith-centered system that helps you organize your life around what truly matters: your deen, your wellbeing, and your responsibilities, in balance.
              </p>
              <p className="text-sm font-bold text-primary italic">"A gentle companion for your daily life."</p>
            </section>

            {/* What's Inside */}
            <section className="space-y-6">
              <h2 className="text-xl font-display font-bold text-primary">✨ What’s Inside</h2>
              <div className="grid grid-cols-2 gap-3">
                {sections.slice(0, 6).map((s, i) => (
                  <div key={i} className={`${s.color} p-4 rounded-2xl flex flex-col gap-2`}>
                    <s.icon className="w-5 h-5 opacity-60" />
                    <span className="text-xs font-bold leading-tight">{s.title}</span>
                  </div>
                ))}
                <div className="col-span-2 bg-neutral-100 p-4 rounded-2xl text-center text-[10px] font-medium opacity-60">
                  + Cooking, Cleaning, Seasons & more
                </div>
              </div>
            </section>

            {/* Pricing */}
            <section className="text-center p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">One-Time Purchase</span>
              <div className="text-4xl font-display font-bold text-emerald-900 mb-4">$27 <span className="text-lg opacity-40">USD</span></div>
              <div className="space-y-2 mb-6">
                {["Lifetime access", "No subscriptions", "Future updates"].map((item, i) => (
                  <div key={i} className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-800">
                    <Check className="w-3 h-3" /> {item}
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => setShowApp(true)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-12 shadow-lg shadow-emerald-200"
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </section>

            {/* Note from creator */}
            <section className="pt-6 border-t border-dashed border-neutral-200">
               <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-2xl">🕊</div>
                  <p className="text-sm italic text-muted-foreground px-4">
                    “I created this app for women like me who want to live with intention, not exhaustion. A space to breathe and return to Allah.”
                  </p>
               </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <MobileLayout>
      <header className="relative h-48 overflow-hidden rounded-b-[2rem] shadow-sm">
         <img 
          src={headerBg} 
          alt="Header Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10" />
        <div className="absolute bottom-6 left-6 text-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium opacity-90 mb-1">Assalamu Alaykum,</p>
            <h1 className="text-3xl font-display font-bold">Welcome Home</h1>
          </motion.div>
        </div>
      </header>

      <div className="px-6 py-8">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground text-sm mb-6 font-medium"
        >
          What would you like to focus on?
        </motion.p>

        <div className="grid grid-cols-2 gap-4 pb-10">
          {sections.map((section, idx) => (
            <SectionCard
              key={section.title}
              {...section}
              delay={0.1 * idx}
            />
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
