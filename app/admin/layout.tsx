"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import { AuthProvider } from "../contexts/AuthContext";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <TooltipProvider>
        <Header />
        <main className="min-h-screen">{children}</main>
        {/* PAS de Footer ici */}
        <Toaster />
      </TooltipProvider>
    </AuthProvider>
  );
}