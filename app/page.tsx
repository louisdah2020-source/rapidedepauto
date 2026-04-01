"use client";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from 'next/image'
import { Car, ChevronRight, Clock, MapPin, Phone, Shield, Star, Truck, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const stats = [
  { value: "+10", label: "Ans d'expérience", icon: Clock },
  { value: "+80", label: "Centres techniques", icon: MapPin },
  { value: "+7", label: "Partenaires assurance", icon: Shield },
];

const services = [
  {
    icon: Car,
    title: "Remplacement Pare-brise",
    description: "Remplacement rapide et professionnel de votre pare-brise avec des pièces de qualité certifiée.",
  },
  {
    icon: Truck,
    title: "Dépannage Auto",
    description: "Service de dépannage et remorquage disponible 24h/24, 7j/7 sur tout le territoire.",
  },
  {
    icon: Wrench,
    title: "Réparation d'Impact",
    description: "Réparation des impacts et fissures sur votre pare-brise sans remplacement complet.",
  },
];

const testimonials = [
  { name: "Kofi Mensah", city: "Abidjan", text: "Service rapide et compétences incroyables. Je recommande vivement !", rating: 5 },
  { name: "Ama Boateng", city: "Yamoussoukro", text: "Expérience parfaite, rapide et professionnelle. Merci beaucoup !", rating: 5 },
  { name: "Youssef Traore", city: "Bouaké", text: "Service de qualité, je les recommande sans hésitation.", rating: 5 },
];
export default function Home() {
  return (<div className="min-h-screen bg-background">
     {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/bg.png" alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 gradient-navy opacity-80" />
        </div>
        <div className="container relative mx-auto px-4 pt-24">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p variants={fadeUp} custom={0} className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Remplacement Pare-brise & Dépannage Auto
            </motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
              Votre sécurité,{" "}
              <span className="text-primary bg-white p-1">notre priorité</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-white text-lg md:text-xl mb-10 max-w-lg">
              Un réseau de centres techniques à travers toute la Côte d'Ivoire. Service rapide, professionnel et agréé toutes assurances.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4">
              <Link href="/sinistre">
                <Button size="lg" className="gradient-sky text-primary-foreground font-semibold text-lg px-8 py-6 hover:opacity-90 transition-opacity animate-pulse-glow">
                  Déclarer un sinistre
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="tel:+22507070707">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary hover:bg-primary hover:text-white text-lg px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  Nous appeler
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 -mt-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <Card className="glass hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <stat.icon className="h-10 w-10 mx-auto mb-4 text-secondary group-hover:scale-110 transition-transform" />
                    <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} custom={0} className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Ce que nous offrons
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-bold text-primary">
              Nos Services
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <Card className="h-full group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-0 bg-card">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl gradient-navy flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-5xl font-bold text-primary mb-6">
              Un réseau de centres à travers toute la Côte d'Ivoire
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-primary text-lg mb-10">
              Trouvez le centre le plus proche de chez vous et bénéficiez d'un service rapide et de qualité.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link href="/sinistre">
                <Button size="lg" className="gradient-sky text-white font-semibold text-lg px-10 py-6 hover:opacity-90 transition-opacity">
                  Faire une déclaration
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} custom={0} className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Ils nous font confiance
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-bold text-primary">
              Témoignages
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-5 w-5 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <p className="text-foreground/80 italic mb-6 leading-relaxed">&quot;{t.text}&quot;</p>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.city}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>);
}
