"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const contactInfo = [
  { icon: Phone, label: "Téléphone", value: "+225 272228181813", href: "tel:+225272228181813" },
  { icon: MessageCircle, label: "WhatsApp", value: "+225 0702050579", href: "https://wa.me/2250702050579" },
  { icon: Mail, label: "Email", value: "infos@rapideautodepannage.com", href: "mailto:infos@rapideautodepannage.com" },
  { icon: MapPin, label: "Adresse", value: "Plateau, Abidjan", href: "#" },
  { icon: Clock, label: "Horaires", value: "Lun-Ven 8:30-16:30, Sam 8:30-12:30", href: "#" },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">


      <section className="gradient-navy pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary text-sm uppercase tracking-widest mb-2">Nous sommes à votre écoute</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary">
            Contactez-<span className="text-primary">Nous</span>
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-2 space-y-6">
              <motion.h2 variants={fadeUp} custom={0} className="text-2xl font-bold text-foreground mb-6">
                Informations de contact
              </motion.h2>
              {contactInfo.map((c, i) => (
                <motion.div key={c.label} variants={fadeUp} custom={i + 1}>
                  <a
                    href={c.href}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full gradient-navy flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <c.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{c.label}</p>
                      <p className="text-sm text-muted-foreground">{c.value}</p>
                    </div>
                  </a>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-3">
              <motion.div variants={fadeUp} custom={0}>
                <Card className="shadow-xl">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-foreground mb-6">Envoyez-nous un message</h3>
                    <div className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Nom Complet</Label>
                          <Input name="name" placeholder="Votre nom" value={formData.name} onChange={handleChange} />
                        </div>
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Email</Label>
                          <Input name="email" type="email" placeholder="votre@email.com" value={formData.email} onChange={handleChange} />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Téléphone</Label>
                          <Input name="phone" placeholder="+225 0X XX XX XX XX" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Sujet</Label>
                          <Input name="subject" placeholder="Sujet de votre message" value={formData.subject} onChange={handleChange} />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Message</Label>
                        <Textarea name="message" placeholder="Votre message..." rows={5} value={formData.message} onChange={handleChange} />
                      </div>
                      <Button className="w-full gradient-navy text-primary-foreground font-semibold py-6 hover:opacity-90 transition-opacity gap-2">
                        <Send className="h-4 w-4" /> Envoyer le message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.586427680005!2d-4.001202199999999!3d5.327015899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1eb3dc8f9c8a7%3A0xa3a650c7129c8044!2sRAPIDE%20AUTO%20GROUPE!5e0!3m2!1sfr!2sde!4v1775564435824!5m2!1sfr!2sde"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Notre localisation"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
