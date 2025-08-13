import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Schedule from "./pages/Schedule";
import ExamBoard from "./pages/ExamBoard";
import Homeworks from "./pages/Homeworks";
import GradeReport from "./pages/GradeReport";
import Cadeiras from "./pages/Cadeiras";
import PlanoEstudos from "./pages/PlanoEstudos";
import Presencas from "./pages/Presencas";
import Biblioteca from "./pages/Biblioteca";
import Test from "./pages/Test";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/horario" element={<Schedule />} />
          <Route path="/exames" element={<ExamBoard />} />
          <Route path="/trabalhos" element={<Homeworks />} />
          <Route path="/notas" element={<GradeReport />} />
          <Route path="/cadeiras" element={<Cadeiras />} />
          <Route path="/plano-estudos" element={<PlanoEstudos />} />
          <Route path="/presencas" element={<Presencas />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/test" element={<Test />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
