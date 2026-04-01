"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner, Toaster } from "@/components/ui/sonner";
import Header from "./Header";
import Footer from "./Footer";
import { useRef } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = useRef(new QueryClient()).current;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Header />
        {children}
        <Footer />
      </TooltipProvider>
    </QueryClientProvider>
  );
}