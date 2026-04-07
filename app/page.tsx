"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShieldCheck, Wrench, Truck, Clock, MapPin, CheckCircle2, PhoneCall, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    title: "Expertise Pare-Brise",
    subtitle: "Réparation et remplacement rapide par nos experts certifiés.",
    image: "/Gemini_Generated_Image_k8zicjk8zicjk8zi.png",
    icon: ShieldCheck,
    color: "text-blue-400",
  },
  {
    id: 2,
    title: "Dépannage Pneumatique",
    subtitle: "Une crevaison ? Nous changeons votre roue sur place en un temps record.",
    image: "/Gemini_Generated_Image_qhdakkqhdakkqhda.png",
    icon: Wrench,
    color: "text-secondary",
  },
  {
    id: 3,
    title: "Remorquage 24h/7j",
    subtitle: "Assistance routière complète et remorquage sécurisé où que vous soyez.",
    image: "/Gemini_Generated_Image_nmcc44nmcc44nmcc.png",
    icon: Truck,
    color: "text-red-400",
  },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem("towly-popup-seen");
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setShowPopup(true), 2500); // Apparaît après 2.5 secondes
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    localStorage.setItem("towly-popup-seen", "true");
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((current + 1) % slides.length);
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Popup d'ouverture */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-card border border-border rounded-3xl p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-4 right-4">
                <button onClick={closePopup} className="p-2 rounded-full hover:bg-muted transition-colors">
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative w-full h-48 mb-6 rounded-2xl overflow-hidden">
                  <Image
                    src="/Gemini_Generated_Image_k8zicjk8zicjk8zi.png" 
                    alt="Assistance Towly"
                    fill
                    className="object-cover"
                  />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">Besoin d'une assistance ?</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Ne restez pas bloqué. Déclarez votre sinistre en ligne en moins de 2 minutes pour une intervention prioritaire.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <Button asChild onClick={closePopup} className="flex-1 gradient-sky text-white font-bold py-6 text-base">
                    <Link href="/sinistre">Déclarer un sinistre</Link>
                  </Button>
                  <Button variant="outline" onClick={closePopup} className="flex-1 py-6 text-base">
                    Plus tard
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {/* Hero Slider Section */}
        <section className="relative h-[85vh] w-full overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
              
              {/* Image */}
              <Image
                src={slides[current].image}
                alt={slides[current].title}
                fill
                priority
                unoptimized
                className="object-cover"
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="container mx-auto px-6">
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="max-w-2xl"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      {(() => {
                        const Icon = slides[current].icon;
                        return <Icon className={`h-8 w-8 ${slides[current].color}`} />;
                      })()}
                      <span className="text-primary-foreground font-medium tracking-wider uppercase text-sm">
                        Service Towly Pro
                      </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                      {slides[current].title.split(' ')[0]}{" "}
                      <span className={slides[current].color}>
                        {slides[current].title.split(' ').slice(1).join(' ')}
                      </span>
                    </h1>
                    <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-lg">
                      {slides[current].subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Button asChild size="lg" className="gradient-sky text-primary-foreground px-8 font-bold">
                        <Link href="/sinistre">Déclarer un sinistre</Link>
                      </Button>
                      <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
                        <Link href="/services">Nos Services</Link>
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </section>

        {/* Quick Stats Section */}
        <section className="py-12 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Intervention", value: "30 min", icon: Clock },
                { label: "Disponibilité", value: "24h/6j", icon: ShieldCheck },
                { label: "Experts", value: "50+", icon: Wrench },
                { label: "Villes", value: "02+", icon: MapPin },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <stat.icon className="h-6 w-6 text-secondary mb-2" />
                  <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Nos Services d'Urgence</h2>
              <p className="text-muted-foreground text-lg">
                rapide auto depannage vous accompagne avec des solutions de dépannage modernes et une transparence totale sur les tarifs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Bris de Glace",
                  desc: "Réparation d'impact ou remplacement de pare-brise à domicile ou en atelier.",
                  icon: ShieldCheck,
                },
                {
                  title: "Dépannage Mécanique",
                  desc: "Batterie à plat, erreur de carburant ou crevaison ? Nos dépanneurs interviennent sur place.",
                  icon: Wrench,
                },
                {
                  title: "Remorquage Longue Distance",
                  desc: "Transport sécurisé de votre véhicule vers le garage de votre choix ou votre domicile.",
                  icon: Truck,
                },
              ].map((service, i) => (
                <div key={i} className="p-8 rounded-2xl border border-border bg-card hover:border-secondary/50 transition-colors group">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <Link href="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-2">
                    En savoir plus <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Works Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Réalisations Récentes</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez en images nos dernières interventions sur le terrain. Rapidité et professionnalisme garantis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { url: "/Gemini_Generated_Image_k8zicjk8zicjk8zi.png", title: "Remplacement pare-brise" },
                { url: "/WhatsApp Image 2026-04-07 at 13.33.13.jpeg", title: "Remplacement pare-brise" },
                { url: "/WhatsApp Image 2026-04-07 at 13.33.12.jpeg", title: "Remplacement pare-brise" },
                { url: "/WhatsApp Image 2026-04-07 at 13.34.18.jpeg", title: "Remplacement pare-brise" },
                { url: "/WhatsApp Image 2026-04-07 at 13.34.13.jpeg", title: "Remplacement pare-brise" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative h-64 overflow-hidden rounded-xl shadow-md bg-black"
                >
                  <Image
                    src={item.url}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-70"
                  />
                  <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                    <p className="text-white text-sm font-medium">{item.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="bg-primary rounded-3xl p-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
                <Truck className="w-full h-full rotate-12 translate-x-1/4" />
              </div>
              
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Besoin d'une assistance immédiate ?
                </h2>
                <p className="text-blue-100 text-lg mb-10">
                  Ne restez pas bloqué sur le bord de la route. Nos opérateurs sont prêts à vous envoyer le dépanneur le plus proche.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-secondary text-primary hover:bg-white transition-colors gap-2 px-8 font-bold">
                    <PhoneCall className="h-5 w-5" /> Appeler le +225 272228181813
                  </Button>
                  <div className="flex items-center gap-4 text-white/80">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-primary bg-gray-300 overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                        </div>
                      ))}
                    </div>
                    <span className="text-sm">
                      <span className="font-bold text-white">4.9/5</span> basé sur 2k+ avis
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}