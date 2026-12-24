import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { PURCHASE_URL } from "./const";
import { ArrowRight, ShoppingCart } from "lucide-react";
import Home from "./pages/Home";
import StoryDetail from "./pages/StoryDetail";
import VitalityLanding from "./pages/VitalityLanding";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/vitality-care"} component={VitalityLanding} />
      <Route path={"/mens-common-ground/:id"} component={StoryDetail} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
          <a className="global-purchase-cta" href={PURCHASE_URL} target="_blank" rel="noopener noreferrer" aria-label="구매 페이지 열기">
            <ShoppingCart size={20} strokeWidth={2.5} />
            <span>구매하기</span>
            <ArrowRight size={17} />
          </a>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
