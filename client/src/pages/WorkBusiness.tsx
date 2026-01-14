import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Briefcase, Rocket, Book, Mail, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function WorkBusiness() {
  return (
    <MobileLayout>
      <div className="bg-slate-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 text-slate-900">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-slate-900">Work & Growth</h1>
        </header>

        <main className="px-6 space-y-6 pb-20">
          <Tabs defaultValue="work" className="w-full">
            <TabsList className="w-full bg-slate-200/50 p-1 mb-6 rounded-xl overflow-x-auto justify-start h-auto">
              <TabsTrigger value="work" className="rounded-lg px-4 py-2">Work</TabsTrigger>
              <TabsTrigger value="business" className="rounded-lg px-4 py-2">Business</TabsTrigger>
              <TabsTrigger value="study" className="rounded-lg px-4 py-2">Study</TabsTrigger>
              <TabsTrigger value="admin" className="rounded-lg px-4 py-2">Admin</TabsTrigger>
            </TabsList>

            <TabsContent value="work" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-blue-500" /> Daily Work Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {["Finish report", "Team meeting @ 2pm", "Update spreadsheet"].map((task) => (
                    <div key={task} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 cursor-pointer">
                      <div className="w-4 h-4 rounded border border-slate-300" />
                      <span className="text-sm">{task}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="business" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-purple-500" /> Business Projects
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  {["Content", "Products", "Clients"].map((p) => (
                    <div key={p} className="p-4 rounded-xl bg-purple-50 border border-purple-100 text-center">
                      <p className="text-sm font-bold text-purple-900">{p}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" /> Income Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-3/4" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 text-right">75% of monthly goal</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="study" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Book className="w-4 h-4 text-orange-500" /> Study Blocks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {["Homework: Math", "Exams: History Prep", "Reading: Chapters 4-5"].map((s) => (
                    <div key={s} className="flex justify-between items-center p-3 rounded-lg bg-orange-50/50">
                      <span className="text-sm font-medium">{s}</span>
                      <Button variant="ghost" size="sm" className="h-7 text-[10px]">Start</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-500" /> Admin & Emails
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                   <div className="p-3 rounded-lg border border-slate-100 flex justify-between items-center">
                      <span className="text-sm">Inbox Zero Goal</span>
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">12 Left</span>
                   </div>
                   <div className="p-3 rounded-lg border border-slate-100 flex justify-between items-center">
                      <span className="text-sm">Pending Invoices</span>
                      <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full">3</span>
                   </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </MobileLayout>
  );
}
