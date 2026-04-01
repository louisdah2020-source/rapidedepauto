"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, UserCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/contexts/AuthContext";

const navItems = [
  { label: "Accueil", path: "/" },
  { label: "Qui Sommes-Nous", path: "/about" },
  { label: "Engagement", path: "/engagement" },
  { label: "Centres", path: "/centres" },
  { label: "Carrières", path: "/carrieres" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileUserOpen, setMobileUserOpen] = useState(false);
  const pathname = usePathname();

  const { user, logout } = useAuth();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  if (!mounted) return null; // ⚠️ Evite l'hydration mismatch

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-white"
        } backdrop-blur-md`}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-blue-900 via-blue-600 to-sky-400" />

        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 group">
              <div className="relative h-9 w-9 lg:h-10 lg:w-10 rounded-full overflow-hidden ring-2 ring-blue-100 group-hover:ring-blue-400 transition-all shadow-sm shrink-0">
                <Image
                  src="/logo.jpeg"
                  fill
                  sizes="40px"
                  alt="Rapide Auto Dépannage"
                  className="object-cover"
                />
              </div>
              <div className="hidden xl:block leading-tight">
                <span className="block font-bold text-blue-900 text-sm tracking-tight">
                  Rapide Auto
                </span>
                <span className="block font-semibold text-sky-500 text-xs uppercase tracking-wide">
                  Dépannage
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`relative px-2.5 py-1.5 text-[13px] font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-blue-700"
                        : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-1 left-2.5 right-2.5 h-px bg-blue-500 transition-transform origin-left ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Phone */}
              <a
                href="tel:+212522663166"
                className="hidden 2xl:flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                +212 5 22 66 31 66
              </a>
              {/* Déclarer un sinistre */}
              <Link href="/sinistre" className="hidden sm:block">
                <Button
                  size="sm"
                  className="bg-blue-800 hover:bg-blue-900 text-white font-semibold shadow hover:shadow-md transition-all text-xs px-3 h-8 whitespace-nowrap"
                >
                  <AlertTriangle className="h-3.5 w-3.5 mr-1.5 text-yellow-300 shrink-0" />
                  Déclarer un sinistre
                </Button>
              </Link>

              {/* User */}
              {user ? (
                <div className="relative hidden lg:flex items-center">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1 text-xs font-semibold text-blue-800 hover:text-blue-900"
                  >
                    <UserCircle className="h-4 w-4" />
                    {user.name}
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 top-9 w-48 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                      {/* lien admin visible seulement si admin */}
                      {user.role === "admin" && (
                        <Link
                          href="/admin"
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Administration
                        </Link>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        Se déconnecter
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/auth" className="hidden lg:block">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-600 hover:text-blue-700 hover:bg-blue-50 font-medium text-xs px-2.5 h-8 whitespace-nowrap"
                  >
                    <UserCircle className="h-3.5 w-3.5 mr-1" />
                    Connexion
                  </Button>
                </Link>
              )}

              {/* Burger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                className="xl:hidden p-1.5 text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm xl:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl xl:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 rounded-full overflow-hidden ring-2 ring-blue-100 shrink-0">
                    <Image
                      src="/logo.jpeg"
                      fill
                      sizes="36px"
                      alt="Logo"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-blue-900 text-sm leading-tight">
                      Rapide Auto
                    </p>
                    <p className="font-semibold text-sky-500 text-xs uppercase tracking-wide">
                      Dépannage
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
                {navItems.map((item, i) => {
                  const isActive = pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 + 0.08 }}
                    >
                      <Link
                        href={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                          isActive
                            ? "text-blue-700 bg-blue-50"
                            : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="px-4 py-5 border-t border-slate-100 space-y-2.5">
                <a
                  href="tel:+212522663166"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-lg transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  +225 5 22 66 31 66
                </a>

                <Link href="/sinistre" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold shadow text-sm">
                    <AlertTriangle className="h-4 w-4 mr-2 text-yellow-300 shrink-0" />
                    Déclarer un sinistre
                  </Button>
                </Link>

                {user ? (
                  <div className="space-y-2">
                    {/* bouton nom utilisateur */}
                    <button
                      onClick={() => setMobileUserOpen(!mobileUserOpen)}
                      className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-blue-800 bg-blue-50 px-4 py-2.5 rounded-lg"
                    >
                      <UserCircle className="h-4 w-4 shrink-0" />
                      {user.name}
                    </button>

                    {/* dropdown mobile */}
                    {mobileUserOpen && (
                      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
                        {/* lien admin seulement si admin */}
                        {user.role === "admin" && (
                          <Link
                            href="/admin"
                            onClick={() => {
                              setMobileUserOpen(false);
                              setMobileOpen(false);
                            }}
                            className="block px-4 py-3 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                          >
                            Administration
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                        >
                          Se déconnecter
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href="/auth" onClick={() => setMobileOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full text-slate-700 border-slate-200 text-sm"
                    >
                      <UserCircle className="h-4 w-4 mr-2 shrink-0" />
                      Connexion / Inscription
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
