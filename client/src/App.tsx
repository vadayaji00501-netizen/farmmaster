import { QueryClientProvider } from "@tanstack/react-query";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";

import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import FieldsPage from "@/pages/fields-page";
import WeatherPage from "@/pages/weather-page";
import CropsPage from "@/pages/crops-page";
import FinancesPage from "@/pages/finances-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <ProtectedRoute path="/" component={HomePage} />
      <ProtectedRoute path="/fields" component={FieldsPage} />
      <ProtectedRoute path="/weather" component={WeatherPage} />
      <ProtectedRoute path="/crops" component={CropsPage} />
      <ProtectedRoute path="/finances" component={FinancesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
