"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminDemandes } from "@/components/admin/AdminDemandes";
import { AdminVilles } from "@/components/admin/AdminVilles";
import { AdminSettings } from "@/components/admin/AdminSettings";
import {  useAuth } from "../contexts/AuthContext";

const TAB_KEY = "rad_admin_tab";

// Le vrai contenu de la page admin
const AdminContent = () => {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      return localStorage.getItem(TAB_KEY) || "dashboard";
    } catch {
      return "dashboard";
    }
  });

  useEffect(() => {
    if (isLoading) return;
    if (!user || user.role !== "admin") {
      router.push("/auth");
    }
  }, [user, isLoading, router]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    try {
      localStorage.setItem(TAB_KEY, tab);
    } catch {}
  };

  const renderContent = () => {
    switch (activeTab) {
      case "demandes":
        return <AdminDemandes />;
      case "villes":
        return <AdminVilles />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  if (isLoading || !user || user.role !== "admin") return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AdminSidebar activeTab={activeTab} onTabChange={handleTabChange} />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border/50 px-4">
            <SidebarTrigger className="mr-4" />
            <span className="text-sm text-muted-foreground font-poppins">
              Rapide Auto Dépannage — Administration
            </span>
          </header>
          <main className="flex-1 p-4 md:p-8 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

// Page admin avec AuthProvider autour
const AdminPage = () => {
  return (
    <AdminContent />
  );
};

export default AdminPage;