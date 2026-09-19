import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routers } from "./router";
import { IncidentIQProvider } from "./lib/incidentiq/store";
import { ErrorBoundary } from "./components/incidentiq/ErrorBoundary";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  const router = createBrowserRouter(routers);
  return (
    <ErrorBoundary fallbackTitle="Application bootstrap error encountered.">
      <QueryClientProvider client={queryClient}>
        <IncidentIQProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner position="top-right" richColors />
            <RouterProvider router={router} />
          </TooltipProvider>
        </IncidentIQProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
