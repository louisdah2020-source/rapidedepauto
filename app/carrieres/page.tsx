"use client";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Users, Heart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const perks = [
  { icon: TrendingUp, title: "Évolution de carrière", description: "Des plans de développement personnalisés et des formations continues pour progresser." },
  { icon: Users, title: "Esprit d'équipe", description: "Une culture collaborative où chaque voix compte et chaque talent est valorisé." },
  { icon: Heart, title: "Bien-être au travail", description: "Mutuelle santé, primes de performance et un environnement de travail moderne." },
];

const openings = [
  { title: "Technicien Pare-brise", location: "Abidjan", type: "CDI", description: "Recherchons technicien expérimenté pour remplacement et réparation de pare-brise." },
  { title: "Responsable Centre", location: "Yamoussoukro", type: "CDI", description: "Manager expérimenté pour superviser les opérations quotidiennes d'un centre." },
  { title: "Commercial B2B", location: "Bouaké", type: "CDI", description: "Développer et maintenir les relations avec les compagnies d'assurance partenaires." },
  { title: "Mécanicien Dépanneur", location: "San-Pédro", type: "CDI", description: "Rejoignez notre équipe de dépannage pour des interventions sur route." },
  { title: "Chargé(e) Service Client", location: "Abidjan", type: "CDD", description: "Accueil et prise en charge des clients, gestion des dossiers sinistres." },
];

const Carrieres = () => {
  return (
    <div className="min-h-screen bg-background">
      

      <section className="gradient-navy pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary text-sm uppercase tracking-widest mb-2">Rejoignez l'aventure</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary">
            Nos <span className="text-primary">Carrières</span>
          </h1>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Pourquoi nous rejoindre ?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-2xl mx-auto">
              Intégrez une entreprise en pleine croissance qui valorise ses collaborateurs et investit dans leur avenir.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {perks.map((p, i) => (
              <motion.div key={p.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className="h-full text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 mx-auto rounded-2xl gradient-sky flex items-center justify-center mb-6">
                      <p.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Offres d'emploi
            </motion.h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {openings.map((o, i) => (
              <motion.div key={o.title + o.location} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className="hover:shadow-lg transition-shadow group cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="h-5 w-5 text-secondary" />
                          <h3 className="font-bold text-foreground">{o.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{o.description}</p>
                        <div className="flex gap-3">
                          <span className="text-xs px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium">{o.location}</span>
                          <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">{o.type}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="gap-1 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                        Postuler <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    
    </div>
  );
};

export default Carrieres;
