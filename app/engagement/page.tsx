"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Clock, ThumbsUp, Recycle, HeartHandshake } from "lucide-react";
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

const commitments = [
  { icon: ShieldCheck, title: "Qualité Certifiée", description: "Toutes nos pièces sont certifiées aux normes européennes. Nous utilisons exclusivement des pare-brises de qualité OEM pour garantir votre sécurité." },
  { icon: Clock, title: "Rapidité d'intervention", description: "Nos techniciens interviennent en moins de 2 heures dans la plupart des cas. Votre temps est précieux, nous le respectons." },
  { icon: ThumbsUp, title: "Garantie à vie", description: "Chaque intervention est couverte par une garantie à vie. Nous assumons la responsabilité totale de la qualité de notre travail." },
  { icon: HeartHandshake, title: "Satisfaction Client", description: "98% de nos clients nous recommandent. Nous mesurons et améliorons continuellement la satisfaction de nos clients." },
  { icon: Leaf, title: "Engagement Écologique", description: "Nous recyclons 100% des pare-brises remplacés et utilisons des procédés respectueux de l'environnement." },
  { icon: Recycle, title: "Économie Circulaire", description: "Nos centres pratiquent le tri sélectif et favorisent les fournisseurs locaux pour réduire notre empreinte carbone." },
];

const Engagement = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="gradient-navy pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary text-sm uppercase tracking-widest mb-2">Notre promesse</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary">
            Notre <span className="text-primary">Engagement</span>
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="text-2xl md:text-4xl font-bold text-foreground mb-4">
              Un engagement fort envers nos clients et la planète
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground leading-relaxed">
              Nous croyons qu'un service automobile de qualité doit aussi être responsable. C'est pourquoi chaque aspect de notre activité est guidé par des valeurs d'excellence, de transparence et de durabilité.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {commitments.map((c, i) => (
              <motion.div key={c.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-0 bg-card">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl gradient-navy flex items-center justify-center mb-6">
                      <c.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{c.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{c.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Prêt à bénéficier de notre expertise ?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-primary text-lg mb-8 max-w-xl mx-auto">
              Contactez-nous dès maintenant pour une prise en charge rapide et professionnelle.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Engagement;
