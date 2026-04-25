import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import ThreeWord from "./pages/ThreeWord.tsx";
import ThreeWordPerson from "./pages/ThreeWordPerson.tsx";
import CauseEffect from "./pages/CauseEffect.tsx";
import Reason from "./pages/Reason.tsx";
import Conditional from "./pages/Conditional.tsx";
import Simultaneous from "./pages/Simultaneous.tsx";
import Emotion from "./pages/Emotion.tsx";
import Personality from "./pages/Personality.tsx";
import Place from "./pages/Place.tsx";
import Purpose from "./pages/Purpose.tsx";
import Particle from "./pages/Particle.tsx";
import Adverb from "./pages/Adverb.tsx";
import Worksheet from "./pages/Worksheet.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/three-word" element={<ThreeWord />} />
          <Route path="/three-word-person" element={<ThreeWordPerson />} />
          <Route path="/cause-effect" element={<CauseEffect />} />
          <Route path="/reason" element={<Reason />} />
          <Route path="/conditional" element={<Conditional />} />
          <Route path="/simultaneous" element={<Simultaneous />} />
          <Route path="/place" element={<Place />} />
          <Route path="/emotion" element={<Emotion />} />
          <Route path="/personality" element={<Personality />} />
          <Route path="/purpose" element={<Purpose />} />
          <Route path="/particle" element={<Particle />} />
          <Route path="/adverb" element={<Adverb />} />
          <Route path="/worksheet" element={<Worksheet />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
