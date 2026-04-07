"use client";
import { motion } from "framer-motion";
import { Shield, Award, Users, Heart, CheckCircle, Target, Eye } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const values = [
  { icon: Shield, title: "Fiabilité", description: "Des interventions professionnelles avec des pièces certifiées et une garantie à vie sur tous nos services." },
  { icon: Award, title: "Excellence", description: "Une équipe d'experts formés aux dernières technologies du secteur automobile." },
  { icon: Users, title: "Proximité", description: "+02 centres à travers la côte d'ivoire pour être toujours proche de nos clients." },
  { icon: Heart, title: "Engagement", description: "Un service client dédié qui vous accompagne de A à Z dans vos démarches." },
];

const milestones = [
  { year: "2014", event: "Création de Rapide Auto Dépannage à Abidjan" },
  { year: "2016", event: "Ouverture de 10 centres techniques supplémentaires" },
  { year: "2018", event: "Partenariats avec les principales compagnies d'assurance" },
  { year: "2020", event: "Lancement du service de dépannage 24h/24" },
  { year: "2022", event: "Expansion à +60 centres sur tout le territoire" },
  { year: "2024", event: "+80 centres et certification qualité internationale" },
];

const QuiSommesNous = () => {
  return (
    <div className="min-h-screen bg-background">
      

      <section className="gradient-navy pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
            >
              <Image
                src="/Gemini_Generated_Image_k8zicjk8zicjk8zi.png"
                alt="Réparateur de pare-brise en plein travail"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-left"
            >
              <p className="text-secondary text-sm uppercase tracking-widest mb-4 font-semibold">Découvrez notre histoire</p>
              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight">
                Qui <span className="text-primary">Sommes-Nous</span> ?
              </h1>
              <p className="text-primary/90 text-lg leading-relaxed max-w-xl">
                Rapide Auto Dépannage est né d'une volonté simple : offrir aux automobilistes un service d'assistance transparent, rapide et d'une qualité irréprochable.
                Depuis plus de 10 ans, nous combinons savoir-faire artisanal et technologies de pointe pour garantir votre sécurité sur la route.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <motion.div variants={fadeUp} custom={0}>
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Notre Mission</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Chez Rapide Auto Dépannage, notre mission est de fournir un service de remplacement de pare-brise et de dépannage automobile de la plus haute qualité à travers toute la Côte d'Ivoire.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nous nous engageons à offrir une expérience client exceptionnelle, des interventions rapides et des solutions durables, agréées par toutes les compagnies d'assurance.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} custom={1}>
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Notre Vision</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Devenir le leader national du remplacement de pare-brise et du dépannage automobile, reconnu pour notre excellence, notre innovation et notre réseau étendu.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nous aspirons à couvrir chaque ville de la Côte d'Ivoire avec un centre technique de proximité, pour que chaque automobiliste bénéficie d'un service rapide et de qualité.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Ce qui nous anime</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold text-foreground">Nos Valeurs</motion.h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div key={v.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className="h-full text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 mx-auto rounded-2xl gradient-navy flex items-center justify-center mb-4">
                      <v.icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{v.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.p variants={fadeUp} custom={0} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Notre parcours</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold text-foreground">Notre Histoire</motion.h2>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full gradient-sky flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-primary-foreground" />
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="font-bold text-secondary text-lg">{m.year}</p>
                  <p className="text-foreground">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default QuiSommesNous;
