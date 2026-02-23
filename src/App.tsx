import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Apps from "./pages/Apps";
import PurchaseRFQ from "./pages/purchase/PurchaseRFQ";
import PurchaseRFQDetail from "./pages/purchase/PurchaseRFQDetail";
import Sales from "./pages/sales/Sales";
import Inventory from "./pages/inventory/Inventory";
import Products from "./pages/products/Products";
import Dashboard from "./pages/dashboard/Dashboard";
import CopilotOverview from "./pages/copilot/CopilotOverview";
import CopilotRecommendations from "./pages/copilot/CopilotRecommendations";
import CopilotForecast from "./pages/copilot/CopilotForecast";
import CopilotApprovals from "./pages/copilot/CopilotApprovals";
import CopilotWorkflow from "./pages/copilot/CopilotWorkflow";
import CopilotChat from "./pages/copilot/CopilotChat";
import SettingsPage from "./pages/settings/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/purchase" element={<Navigate to="/purchase/rfq" replace />} />
          <Route path="/purchase/rfq" element={<PurchaseRFQ />} />
          <Route path="/purchase/rfq/:id" element={<PurchaseRFQDetail />} />
          <Route path="/purchase/*" element={<PurchaseRFQ />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/sales/*" element={<Sales />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/inventory/*" element={<Inventory />} />
          <Route path="/accounting" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/*" element={<Products />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/copilot" element={<CopilotOverview />} />
          <Route path="/copilot/forecast" element={<CopilotForecast />} />
          <Route path="/copilot/recommendations" element={<CopilotRecommendations />} />
          <Route path="/copilot/approvals" element={<CopilotApprovals />} />
          <Route path="/copilot/workflow" element={<CopilotWorkflow />} />
          <Route path="/copilot/chat" element={<CopilotChat />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/settings/*" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
