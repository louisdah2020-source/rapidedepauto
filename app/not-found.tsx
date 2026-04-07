"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6"
      >
        <FileQuestion className="h-12 w-12 text-muted-foreground" />
      </motion.div>
      <h1 className="text-4xl font-bold mb-2 text-foreground">Page introuvable</h1>
      <p className="text-muted-foreground max-w-md mb-8">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Button asChild className="gradient-navy text-primary-foreground px-8 font-bold">
        <Link href="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}