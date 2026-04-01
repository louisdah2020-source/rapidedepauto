"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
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

const centres = [
  { city: "Abidjan", address: "Plateau, Avenue Chardy, Immeuble SOTRA, Cocody", phone: "+225 22 48 12 34", hours: "Lun-Ven 8:30-18:30, Sam 9:00-13:00" },
  { city: "Yamoussoukro", address: "Avenue de la Paix, Résidence Présidentielle", phone: "+225 30 64 56 78", hours: "Lun-Ven 8:30-18:30, Sam 9:00-13:00" },
  { city: "Bouaké", address: "Zone Industrielle, Rue du Commerce Lot 45", phone: "+225 31 63 45 12", hours: "Lun-Ven 8:00-18:00, Sam 9:00-12:00" },
  { city: "Daloa", address: "Route de Gagnoa, Quartier Industriel", phone: "+225 32 79 23 45", hours: "Lun-Ven 8:30-18:00, Sam 9:00-13:00" },
  { city: "Gagnoa", address: "Boulevard du Gouverneur, Zone Commerciale", phone: "+225 32 75 89 01", hours: "Lun-Ven 8:30-18:30, Sam 9:00-13:00" },
  { city: "San-Pédro", address: "Avenue de la Mer, Immeuble Côte d'Ivoire, N°8", phone: "+225 34 77 54 32", hours: "Lun-Ven 8:00-18:00, Sam 9:00-12:00" },
  { city: "Korhogo", address: "Quartier Sonakoura, Rue Amadou Kourouma", phone: "+225 36 85 67 12", hours: "Lun-Ven 8:30-18:00, Sam 9:00-13:00" },
  { city: "Man", address: "Boulevard de l'Indépendance, Résidence Mont Tonkoui", phone: "+225 37 81 45 67", hours: "Lun-Ven 8:30-18:00, Sam 9:00-12:00" },
];

const Centres = () => {
  return (
    <div className="min-h-screen bg-background">
     

      <section className="gradient-navy pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary text-sm uppercase tracking-widest mb-2">Trouvez-nous partout</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary">
            Nos <span className="text-primary">Centres</span>
          </h1>
        </div>
      </section>

      {/* Map */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl overflow-hidden shadow-xl border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973000!2d-4.0411!3d6.8276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ec529cdc91fcb%3A0x7116d91af578ac5f!2sAbidjan!5e0!3m2!1sfr!2sci!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nos centres en Côte d'Ivoire"
            />
          </motion.div>
        </div>
      </section>

      {/* Centres Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              +80 centres à travers la Côte d'Ivoire
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-xl mx-auto">
              Chaque centre dispose d'une équipe certifiée et d'un équipement de pointe pour vous servir.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {centres.map((c, i) => (
              <motion.div key={c.city} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i % 4} variants={fadeUp}>
                <Card className="h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 rounded-full gradient-sky flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground">{c.city}</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <Navigation className="h-4 w-4 mt-0.5 text-secondary shrink-0" />
                        <span>{c.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4 text-secondary shrink-0" />
                        <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">{c.phone}</a>
                      </div>
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 mt-0.5 text-secondary shrink-0" />
                        <span>{c.hours}</span>
                      </div>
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

export default Centres;
