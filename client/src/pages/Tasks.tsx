import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, Plus, Check } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  type: "must" | "nice";
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Pray Dhuhr", completed: false, type: "must" },
    { id: "2", text: "Complete project draft", completed: false, type: "must" },
    { id: "3", text: "Call Mom", completed: true, type: "nice" },
    { id: "4", text: "Water plants", completed: false, type: "nice" },
  ]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const mustDo = tasks.filter(t => t.type === "must");
  const niceDo = tasks.filter(t => t.type === "nice");

  return (
    <MobileLayout>
      <div className="bg-orange-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-orange-100">
              <ArrowLeft className="w-6 h-6 text-orange-900" />
            </Button>
          </Link>
          <h1 className="text-xl font-display font-bold text-orange-900">Today's Tasks</h1>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-orange-100 text-orange-900">
            <Plus className="w-6 h-6" />
          </Button>
        </header>

        <main className="px-6 space-y-8">
          {/* Must Do Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-red-400 rounded-full" />
              <h2 className="text-lg font-bold text-orange-950">Must Do</h2>
            </div>
            <div className="space-y-3">
              {mustDo.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
              ))}
              {mustDo.length === 0 && <p className="text-sm text-orange-900/50 italic">Nothing urgent today.</p>}
            </div>
          </section>

          {/* Nice to Do Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-blue-400 rounded-full" />
              <h2 className="text-lg font-bold text-orange-950">Nice to Do</h2>
            </div>
            <div className="space-y-3">
              {niceDo.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
              ))}
            </div>
          </section>

          {/* Reflection */}
          <section className="pt-4">
             <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100">
                <h3 className="font-display font-semibold text-orange-900 mb-2">End of Day Reflection</h3>
                <p className="text-sm text-orange-800/70 mb-4">Review your day with kindness. What did you accomplish?</p>
                <Button className="w-full bg-orange-200 text-orange-900 hover:bg-orange-300 shadow-none border-0">
                  Start Reflection
                </Button>
             </div>
          </section>
        </main>
      </div>
    </MobileLayout>
  );
}

function TaskItem({ task, onToggle }: { task: Task; onToggle: () => void }) {
  return (
    <motion.div 
      layout
      initial={false}
      onClick={onToggle}
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 border",
        task.completed 
          ? "bg-orange-100/50 border-transparent opacity-60" 
          : "bg-white border-orange-100 shadow-sm hover:shadow-md hover:-translate-y-0.5"
      )}
    >
      <div className={cn(
        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
        task.completed ? "bg-orange-400 border-orange-400" : "border-orange-200"
      )}>
        {task.completed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
      <span className={cn(
        "font-medium text-sm flex-1",
        task.completed ? "text-orange-900/50 line-through" : "text-orange-900"
      )}>
        {task.text}
      </span>
    </motion.div>
  );
}
