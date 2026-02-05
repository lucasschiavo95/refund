import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Components from "./pages/Components";
import Layout from "./pages/Layout";
import Confirmation from "./pages/Confirmation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import RefundDetails from "./pages/RefundDetails";
import NewRefund from "./pages/NewRefund";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";

export function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route path="/components" element={<Components />} />

            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/new-refund" element={<NewRefund />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/refunds/:id" element={<RefundDetails />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </NuqsAdapter>
    </QueryClientProvider>
  );
}
