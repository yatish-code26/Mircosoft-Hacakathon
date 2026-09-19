import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Customers from "./pages/Customers";
import CustomerDetail from "./pages/CustomerDetail";
import Investigations from "./pages/Investigations";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

export const routers = [
  {
    path: "/",
    name: "incident-center",
    element: <Index />,
  },
  {
    path: "/auth",
    name: "auth",
    element: <Auth />,
  },
  {
    path: "/customers",
    name: "customers",
    element: <Customers />,
  },
  {
    path: "/customers/:customerId",
    name: "customer-detail",
    element: <CustomerDetail />,
  },
  {
    path: "/investigations",
    name: "investigations",
    element: <Investigations />,
  },
  {
    path: "/investigations/:incidentId",
    name: "investigation-incident",
    element: <Investigations />,
  },
  {
    path: "/reports",
    name: "reports",
    element: <Reports />,
  },
  {
    path: "/settings",
    name: "settings",
    element: <Settings />,
  },
  /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
  {
    path: "*",
    name: "404",
    element: <NotFound />,
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;
