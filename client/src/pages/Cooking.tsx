import MobileLayout from "@/components/MobileLayout";
import { ArrowLeft, ChefHat, RefreshCw, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Cooking() {
  return (
    <MobileLayout>
      <div className="bg-green-50 min-h-screen">
        <header className="px-6 pt-12 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Link href="/">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-green-100 text-green-900">
                  <ArrowLeft className="w-6 h-6" />
                </Button>
              </Link>
              <h1 className="text-xl font-display font-bold text-green-900">Meal Plan</h1>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-green-100 text-green-900">
            <ShoppingCart className="w-5 h-5" />
          </Button>
        </header>

        <main className="px-6 space-y-6">
          {["Breakfast", "Lunch", "Dinner"].map((meal) => (
             <div key={meal} className="bg-white rounded-2xl p-5 shadow-sm border border-green-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                
                <h3 className="font-display font-semibold text-green-900 relative z-10">{meal}</h3>
                
                <div className="mt-4 relative z-10">
                   <div className="p-4 border-2 border-dashed border-green-100 rounded-xl text-center hover:bg-green-50 transition-colors cursor-pointer">
                      <ChefHat className="w-6 h-6 mx-auto text-green-300 mb-2" />
                      <p className="text-sm text-green-700 font-medium">Add a meal</p>
                   </div>
                </div>

                <div className="mt-3 flex gap-2">
                   <Button variant="ghost" size="sm" className="text-xs h-7 px-2 text-green-600 bg-green-50 hover:bg-green-100">
                      <RefreshCw className="w-3 h-3 mr-1" /> Reuse yesterday
                   </Button>
                </div>
             </div>
          ))}
        </main>
      </div>
    </MobileLayout>
  );
}
