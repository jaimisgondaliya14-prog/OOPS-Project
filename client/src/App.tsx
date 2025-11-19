import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ManufacturingDashboard from "@/pages/ManufacturingDashboard";
import TestingDashboard from "@/pages/TestingDashboard";
import FieldServiceDashboard from "@/pages/FieldServiceDashboard";
import SalesDashboard from "@/pages/SalesDashboard";
import DataPipeline from "@/pages/DataPipeline";
import RealTimeAnalytics from "@/pages/RealTimeAnalytics";
import Reports from "@/pages/Reports";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/manufacturing" component={ManufacturingDashboard} />
      <Route path="/testing" component={TestingDashboard} />
      <Route path="/field-service" component={FieldServiceDashboard} />
      <Route path="/sales" component={SalesDashboard} />
      <Route path="/pipeline" component={DataPipeline} />
      <Route path="/analytics" component={RealTimeAnalytics} />
      <Route path="/reports" component={Reports} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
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
