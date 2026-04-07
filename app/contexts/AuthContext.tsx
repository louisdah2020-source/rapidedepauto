"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useSession } from "@/lib/auth-client";

type AuthContextType = {
  user: any;
  session: any;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { data: session, isPending: isLoading } = useSession();

  return (
    <AuthContext.Provider
      value={{
        user: session?.user,
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};