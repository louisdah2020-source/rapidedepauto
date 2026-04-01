"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuthProvider } from "./contexts/AuthContext";

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider> {/* ✅ enveloppe tout avec AuthProvider */}
      <TooltipProvider>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster />
      </TooltipProvider>
    </AuthProvider>
  );
}