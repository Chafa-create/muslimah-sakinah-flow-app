import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Star, Heart, Plus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

export default function Kids() {
  const [kids, setKids] = useState([
    { id: "yusuf", name: "Yusuf", age: "5", avatar: "👶" },
    { id: "maryam", name: "Maryam", age: "8", avatar: "👧" },
    { id: "zayd", name: "Zayd", age: "3", avatar: "👦" },
  ]);

  return (
    <MobileLayout>
      <div className="bg-yellow-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-yellow-100 text-yellow-900">
                <ArrowLeft className="w-6 h-6" />
              </Button>
            </Link>
            <h1 className="text-xl font-display font-bold text-yellow-900">Kids' Activities</h1>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-yellow-100 text-yellow-900"
            onClick={() => {
              const name = prompt("Enter kid's name:");
              if (name) {
                setKids([...kids, { id: name.toLowerCase(), name, age: "0", avatar: "✨" }]);
              }
            }}
          >
            <Plus className="w-6 h-6" />
          </Button>
        </header>

        <main className="px-6">
          <Tabs defaultValue={kids[0].id} className="w-full">
            <TabsList className="w-full bg-yellow-100/50 p-1 mb-6 rounded-xl overflow-x-auto justify-start h-auto">
              {kids.map((kid) => (
                <TabsTrigger 
                  key={kid.id} 
                  value={kid.id} 
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-yellow-900 data-[state=active]:shadow-sm px-4 py-2"
                >
                  {kid.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {kids.map((kid) => (
              <TabsContent key={kid.id} value={kid.id} className="space-y-6 mt-0">
                <KidProfile name={kid.name} age={kid.age} avatar={kid.avatar} />
              </TabsContent>
            ))}
          </Tabs>
        </main>
      </div>
    </MobileLayout>
  );
}

function KidProfile({ name, age, avatar }: { name: string, age: string, avatar: string }) {
  const activities = [
    { label: "Read a story together", type: "learning" },
    { label: "Practice Arabic letters", type: "islamic" },
    { label: "Building blocks time", type: "play" },
    { label: "Memorize new Surah", type: "islamic" },
  ];

  const lifeSkills = [
    { label: "Brush teeth independently", type: "hygiene" },
    { label: "Put toys away", type: "responsibility" },
    { label: "Help set the table", type: "contribution" },
    { label: "Get dressed", type: "independence" },
  ];

  return (
    <div className="space-y-6">
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-yellow-100 flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center text-2xl">{avatar}</div>
          <div>
             <h2 className="font-bold text-lg text-yellow-900">{name}</h2>
             <p className="text-sm text-yellow-700">{age} years old</p>
          </div>
       </div>

       <div>
          <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" /> Today's Goals
          </h3>
          <div className="space-y-3">
             {activities.map((act, i) => (
               <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-yellow-50 shadow-sm">
                  <Checkbox className="data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400 border-yellow-200" />
                  <div className="flex-1">
                     <p className="text-sm font-medium text-yellow-900">{act.label}</p>
                     <p className="text-xs text-yellow-600/70 capitalize">{act.type}</p>
                  </div>
               </div>
             ))}
          </div>
       </div>

       <div>
          <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5 fill-yellow-400 text-yellow-400" /> Life Skills
          </h3>
          <div className="grid grid-cols-2 gap-3">
             {lifeSkills.map((skill, i) => (
               <div key={i} className="bg-white p-4 rounded-xl border border-yellow-50 shadow-sm flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-bold text-yellow-900 leading-tight">{skill.label}</p>
                    <Checkbox className="data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400 border-yellow-200 h-4 w-4" />
                  </div>
                  <span className="text-[9px] text-yellow-600/70 uppercase tracking-wider font-bold">{skill.type}</span>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
}
