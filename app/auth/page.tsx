"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, LogIn, UserPlus, AlertCircle, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "../contexts/AuthContext";



const AuthPage = () => {
  const router = useRouter();
  const { login, signup } = useAuth(); // Utilise ton AuthProvider
  const [error, setError] = useState("");

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "", phone: "" });

  // -------- LOGIN --------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = await login(loginForm.email, loginForm.password);
    if (!success) {
      setError("Email ou mot de passe incorrect");
      return;
    }
    router.push("/"); // Redirige vers la home après connexion
  };

  // -------- SIGNUP --------
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = await signup(signupForm.name, signupForm.email, signupForm.password);
    if (!success) {
      setError("Cet email existe déjà");
      return;
    }
    router.push("/"); // Redirige vers la home après inscription
  };

  return (
    <div className="min-h-screen bg-background">
      

      <main className="pt-24 pb-16 flex flex-col items-center justify-center min-h-[80vh]">
        {/* Logo */}
        <div className="mb-6">
          <Image src="/logo.jpeg" width={80} height={80} alt="Logo" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md px-4"
        >
          <Card className="border-border/50 shadow-xl">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="text-2xl text-blue-900">Espace Client</CardTitle>
              <CardDescription>Connectez-vous ou créez un compte</CardDescription>
            </CardHeader>

            <CardContent>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center gap-2 text-red-600 text-sm mb-4 p-3 rounded-lg bg-red-50"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </motion.div>
              )}

              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login" className="gap-2">
                    <LogIn className="h-4 w-4" />
                    Connexion
                  </TabsTrigger>

                  <TabsTrigger value="signup" className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Inscription
                  </TabsTrigger>
                </TabsList>

                {/* -------- LOGIN -------- */}
                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="Email"
                        className="pl-10"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="Mot de passe"
                        className="pl-10"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        required
                      />
                    </div>

                    <Button className="w-full bg-blue-800 hover:bg-blue-900 text-white">
                      Se connecter
                    </Button>
                  </form>
                </TabsContent>

                {/* -------- SIGNUP -------- */}
                <TabsContent value="signup">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Nom complet"
                        className="pl-10"
                        value={signupForm.name}
                        onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="Email"
                        className="pl-10"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="Mot de passe"
                        className="pl-10"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        required
                      />
                    </div>

                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="tel"
                        placeholder="Téléphone"
                        className="pl-10"
                        value={signupForm.phone}
                        onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                        required
                      />
                    </div>

                    <Button className="w-full bg-blue-800 hover:bg-blue-900 text-white">
                      Créer un compte
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      
    </div>
  );
};

export default AuthPage;