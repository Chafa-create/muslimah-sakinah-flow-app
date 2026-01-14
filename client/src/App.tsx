import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Tasks from "@/pages/Tasks";
import Cleaning from "@/pages/Cleaning";
import Cooking from "@/pages/Cooking";
import Kids from "@/pages/Kids";
import Study from "@/pages/Study";
import Spirituality from "@/pages/Spirituality";
import WorkBusiness from "@/pages/WorkBusiness";
import HealthEnergy from "@/pages/HealthEnergy";
import Wellbeing from "@/pages/Wellbeing";
import SeasonsEvents from "@/pages/SeasonsEvents";
import Marriage from "@/pages/Marriage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/tasks" component={Tasks} />
      <Route path="/cleaning" component={Cleaning} />
      <Route path="/cooking" component={Cooking} />
      <Route path="/kids" component={Kids} />
      <Route path="/study" component={Study} />
      <Route path="/spirituality" component={Spirituality} />
      <Route path="/work" component={WorkBusiness} />
      <Route path="/health" component={HealthEnergy} />
      <Route path="/wellbeing" component={Wellbeing} />
      <Route path="/seasons" component={SeasonsEvents} />
      <Route path="/marriage" component={Marriage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
