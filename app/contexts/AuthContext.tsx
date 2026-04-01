"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "user" | "admin";

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = "rad_users";
const SESSION_KEY = "rad_user";

// Récupère les utilisateurs depuis localStorage et crée l'admin si nécessaire
function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  let users;
  try {
    users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    users = [];
  }
  // Crée l'admin par défaut si aucun utilisateur
  if (!users.length) {
    const defaultAdmin: StoredUser = {
      id: "1",
      email: "admin@rapideauto.ma",
      name: "Admin RAD",
      role: "admin",
      password: "admin123",
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([defaultAdmin]));
    users = [defaultAdmin];
  }
  return users;
}

function saveStoredUsers(users: StoredUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      getStoredUsers(); // Force création admin si nécessaire
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = getStoredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      const { password: _pw, ...userData } = found;
      setUser(userData);
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    const users = getStoredUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) return false;

    const newStoredUser: StoredUser = {
      id: Date.now().toString(),
      email,
      name,
      role: "user",
      password,
    };
    saveStoredUsers([...users, newStoredUser]);

    const { password: _pw, ...userData } = newStoredUser;
    setUser(userData);
    localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};