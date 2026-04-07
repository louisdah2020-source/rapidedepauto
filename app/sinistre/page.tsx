"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, Phone, MessageCircle, MapPin,
  User, Car as CarIcon, Send, CheckCircle, AlertCircle,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDemandes, saveDemandes, nextId, todayStr } from "@/app/data/demandesStore";
import { createSinistreAction } from "./actions";

const cities = [
  "Abidjan", "Yamoussoukro", "Bouaké", "Daloa", "San-Pédro",
  "Korhogo", "Man", "Gagnoa", "Dimbokro", "African",
];

const carBrands = [
  "Toyota", "Renault", "Dacia", "Peugeot", "Citroën",
  "Volkswagen", "Hyundai", "Kia", "BMW", "Mercedes", "Audi", "Fiat",
];

const damageZones = [
  { id: "windshield",   label: "Pare-brise",              top: "34%", left: "50%" },
  { id: "rear",         label: "Lunette arrière",          top: "74%", left: "50%" },
  { id: "front-left",  label: "Vitre avant gauche",       top: "43%", left: "34%" },
  { id: "front-right", label: "Vitre avant droite",       top: "43%", left: "66%" },
  { id: "rear-left",   label: "Vitre arrière gauche",     top: "60%", left: "34%" },
  { id: "rear-right",  label: "Vitre arrière droite",     top: "60%", left: "66%" },
];

const steps = [
  { id: 1, label: "Assurance & Ville", icon: MapPin },
  { id: 2, label: "Zone endommagée",   icon: CarIcon },
  { id: 3, label: "Informations",      icon: User },
  { id: 4, label: "Contact",           icon: Send },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

// ── helpers ──────────────────────────────────────────────────────────────────

function ErrorMsg({ msg }: { msg: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1 text-destructive text-sm mt-1"
    >
      <AlertCircle className="h-3.5 w-3.5" /> {msg}
    </motion.p>
  );
}

// ── component ─────────────────────────────────────────────────────────────────

const Sinistre = () => {
  const [step, setStep]               = useState(1);
  const [direction, setDirection]     = useState(1);
  const [submitted, setSubmitted]     = useState(false);

  // Step 1
  const [insured, setInsured]         = useState("");
  const [city, setCity]               = useState("");

  // Step 2
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [multiSelect, setMultiSelect] = useState(false);

  // Step 3
  const [name, setName]               = useState("");
  const [phone, setPhone]             = useState("");
  const [brand, setBrand]             = useState("");
  const [model, setModel]             = useState("");

  // Step 4
  const [contactMethod, setContactMethod] = useState("call");

  // Per-step errors
  const [errors, setErrors]           = useState<Record<string, string>>({});

  // ── validation ──────────────────────────────────────────────────────────────

  function validateStep(s: number): boolean {
    const errs: Record<string, string> = {};

    if (s === 1) {
      if (!insured)  errs.insured = "Veuillez indiquer si vous êtes assuré.";
      if (!city)     errs.city    = "Veuillez sélectionner votre ville.";
    }

    if (s === 2) {
      if (selectedZones.length === 0)
        errs.zones = "Veuillez sélectionner au moins une zone endommagée.";
    }

    if (s === 3) {
      if (!name.trim())  errs.name  = "Le nom est requis.";
      if (!phone.trim()) errs.phone = "Le numéro de téléphone est requis.";
      else if (!/^\d{10}$/.test(phone.trim().replace(/\D/g, "")))
      errs.phone = "Le numéro doit contenir 10 chiffres.";
      if (!brand) errs.brand = "Veuillez sélectionner la marque.";
      if (!model.trim()) errs.model = "Le modèle est requis.";
    }
    
    if (s === 4) {
      // Optionnel : validation spécifique pour le contact si besoin
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // ── navigation ──────────────────────────────────────────────────────────────

  function goNext() {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, 4));
  }

  function goPrev() {
    setErrors({});
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  }

  // ── zone toggle ─────────────────────────────────────────────────────────────

  function toggleZone(id: string) {
    setErrors({});
    if (multiSelect) {
      setSelectedZones((prev) =>
        prev.includes(id) ? prev.filter((z) => z !== id) : [...prev, id]
      );
    } else {
      setSelectedZones([id]);
    }
  }

  // ── submit ──────────────────────────────────────────────────────────────────

  async function handleSubmit() {
    const typeLabel = selectedZones
      .map((z) => damageZones.find((d) => d.id === z)?.label ?? z)
      .join(", ");

    try {
      const result = await createSinistreAction({
        clientName: name.trim(),
        clientPhone: phone.trim(),
        city: city,
        problemType: typeLabel,
        vehicle: `${brand} ${model}`.trim(),
        notes: `Assuré: ${insured}. Contact: ${contactMethod === "call" ? "Appel" : "Rappel"}`,
      });

      if (!result.success) {
        throw new Error(result.error);
      }

      // On garde le store local pour l'instant pour la compatibilité UI
      const newDemande = {
        id: result.id || nextId(getDemandes()),
        client: name.trim(),
        tel: phone.trim(),
        email: "",
        ville: city,
        type: typeLabel,
        vehicule: `${brand} ${model}`.trim(),
        statut: "nouvelle" as const,
        date: todayStr(),
        assurance: insured === "oui",
        notes: `Contact préféré : ${contactMethod === "call" ? "Appel" : "Rappel"}`,
      };
      
      const demandes = getDemandes();
      saveDemandes([newDemande, ...demandes]);
      setSubmitted(true);
    } catch (error) {
      setErrors({ submit: "Une erreur est survenue lors de l'envoi." });
    }
  }

  // ── success screen ───────────────────────────────────────────────────────────

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        
        <section className="py-32 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full gradient-sky flex items-center justify-center mb-6"
          >
            <CheckCircle className="h-12 w-12 text-primary-foreground" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-foreground mb-4"
          >
            Demande envoyée !
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-muted-foreground max-w-md mb-8"
          >
            Votre déclaration de sinistre a bien été enregistrée. Notre équipe vous contactera dans les plus brefs délais.
          </motion.p>
          <Button onClick={() => { setSubmitted(false); setStep(1); setInsured(""); setCity(""); setSelectedZones([]); setName(""); setPhone(""); setBrand(""); setModel(""); setContactMethod("call"); }}>
            Faire une autre déclaration
          </Button>
        </section>
      </div>
    );
  }

  // ── main render ──────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Banner */}
      <section className="gradient-navy pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary text-sm uppercase tracking-widest mb-2">Accueil / Déclaration</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground">
            Déclarez un <span className="text-secondary">sinistre</span> !
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
              Un service d'assistance qui fait toute la différence !
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Déclarer un sinistre n'a jamais été aussi facile : notre service dédié vous guide à chaque étape, rendant vos démarches simples et rapides !
            </p>
          </motion.div>

          {/* Stepper */}
          <div className="max-w-3xl mx-auto mb-10">
            <div className="flex items-center justify-between">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{
                        scale: step === s.id ? 1.15 : 1,
                        backgroundColor: step >= s.id ? "hsl(207, 60%, 55%)" : "hsl(210, 20%, 94%)",
                      }}
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    >
                      {step > s.id ? (
                        <CheckCircle className="h-6 w-6 text-primary-foreground" />
                      ) : (
                        <s.icon className={`h-5 w-5 ${step >= s.id ? "text-primary-foreground" : "text-muted-foreground"}`} />
                      )}
                    </motion.div>
                    <span className={`text-xs mt-2 font-medium hidden sm:block ${step >= s.id ? "text-secondary" : "text-muted-foreground"}`}>
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 mx-2">
                      <div className={`h-1 rounded-full transition-colors ${step > s.id ? "bg-secondary" : "bg-muted"}`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <Card className="max-w-3xl mx-auto overflow-hidden">
            <CardContent className="p-8 md:p-12 min-h-[400px] relative">
              <AnimatePresence mode="wait" custom={direction}>

                {/* ── Step 1 ── */}
                {step === 1 && (
                  <motion.div key="step1" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-bold text-foreground mb-8">Assurance & Localisation</h3>
                    <div className="space-y-6">
                      <div>
                        <Label className="text-base font-semibold mb-3 block">Êtes-vous assuré ?</Label>
                        <RadioGroup value={insured} onValueChange={(v) => { setInsured(v); setErrors((e) => ({ ...e, insured: "" })); }} className="flex gap-6">
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="oui" id="oui" />
                            <Label htmlFor="oui">Oui</Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="non" id="non" />
                            <Label htmlFor="non">Non</Label>
                          </div>
                        </RadioGroup>
                        {errors.insured && <ErrorMsg msg={errors.insured} />}
                      </div>

                      <div>
                        <Label className="text-base font-semibold mb-3 block">Sélectionnez votre ville</Label>
                        <Select value={city} onValueChange={(v) => { setCity(v); setErrors((e) => ({ ...e, city: "" })); }}>
                          <SelectTrigger className={`w-full ${errors.city ? "border-destructive" : ""}`}>
                            <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                            <SelectValue placeholder="Sélectionnez votre ville..." />
                          </SelectTrigger>
                          <SelectContent>
                            {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.city && <ErrorMsg msg={errors.city} />}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 2 ── */}
                {step === 2 && (
                  <motion.div key="step2" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="relative w-full md:w-1/2 flex-shrink-0">
                        <Image src="/car-topview.png" width={450} height={450} alt="Vue de dessus du véhicule" className="w-full -rotate-90 h-auto max-h-[450px] object-contain" />
                        {damageZones.map((zone) => (
                          <motion.button
                            key={zone.id}
                            onClick={() => toggleZone(zone.id)}
                            className={`absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all flex items-center justify-center ${
                              selectedZones.includes(zone.id)
                                ? "bg-secondary/50 border-secondary shadow-lg shadow-secondary/40 ring-4 ring-secondary/20"
                                : "bg-secondary/15 border-secondary/50 hover:bg-secondary/30 hover:border-secondary"
                            }`}
                            style={{ top: zone.top, left: zone.left }}
                            whileHover={{ scale: 1.25 }}
                            whileTap={{ scale: 0.85 }}
                          >
                            {selectedZones.includes(zone.id) && (
                              <CheckCircle className="h-5 w-5 text-blue-500" />
                            )}
                          </motion.button>
                        ))}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-3">Zone endommagée</h3>
                        <p className="text-muted-foreground text-sm mb-6">
                          Sélectionnez la zone endommagée en cliquant sur l'un des cercles sur l'image de la voiture.
                        </p>

                        <div className="flex items-center gap-2 mb-6">
                          <Checkbox id="multi" checked={multiSelect} onCheckedChange={(v) => setMultiSelect(v as boolean)} />
                          <Label htmlFor="multi" className="text-sm">Activer la sélection multiple des zones endommagées</Label>
                        </div>

                        {errors.zones && <ErrorMsg msg={errors.zones} />}

                        {selectedZones.length > 0 ? (
                          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                            <p className="text-sm font-semibold text-foreground mb-3">Zones sélectionnées :</p>
                            <div className="flex flex-wrap gap-2">
                              {selectedZones.map((z) => (
                                <motion.span key={z} initial={{ scale: 0 }} animate={{ scale: 1 }}
                                  className="px-4 py-2 rounded-full text-sm font-medium gradient-sky text-primary"
                                >
                                  {damageZones.find((d) => d.id === z)?.label}
                                </motion.span>
                              ))}
                            </div>
                          </motion.div>
                        ) : (
                          <div className="p-6 rounded-xl bg-muted/50 border border-border text-center">
                            <CarIcon className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
                            <p className="text-sm text-muted-foreground">
                              Aucune zone sélectionnée.<br />Cliquez sur un cercle pour commencer.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 3 ── */}
                {step === 3 && (
                  <motion.div key="step3" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-bold text-foreground mb-8">Informations</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Label className="text-sm font-medium mb-2 block">Nom Complet *</Label>
                        <Input
                          placeholder="Votre nom complet"
                          value={name}
                          onChange={(e) => { setName(e.target.value); setErrors((er) => ({ ...er, name: "" })); }}
                          className={errors.name ? "border-destructive" : ""}
                        />
                        {errors.name && <ErrorMsg msg={errors.name} />}
                      </div>

                      <div className="md:col-span-2">
                        <Label className="text-sm font-medium mb-2 block">Numéro de téléphone *</Label>
                        <Input
                          placeholder="+225 01 23 45 67 89"
                          value={phone}
                          onChange={(e) => { setPhone(e.target.value); setErrors((er) => ({ ...er, phone: "" })); }}
                          className={errors.phone ? "border-destructive" : ""}
                        />
                        {errors.phone && <ErrorMsg msg={errors.phone} />}
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Marque de voiture *</Label>
                        <Select value={brand} onValueChange={(v) => { setBrand(v); setErrors((er) => ({ ...er, brand: "" })); }}>
                          <SelectTrigger className={errors.brand ? "border-destructive" : ""}>
                            <SelectValue placeholder="Sélectionnez..." />
                          </SelectTrigger>
                          <SelectContent>
                            {carBrands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.brand && <ErrorMsg msg={errors.brand} />}
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Modèle de voiture *</Label>
                        <Input
                          placeholder="Modèle"
                          value={model}
                          onChange={(e) => { setModel(e.target.value); setErrors((er) => ({ ...er, model: "" })); }}
                          className={errors.model ? "border-destructive" : ""}
                        />
                        {errors.model && <ErrorMsg msg={errors.model} />}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 4 ── */}
                {step === 4 && (
                  <motion.div key="step4" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-bold text-foreground mb-8">Comment souhaitez-vous être contacté ?</h3>
                    <RadioGroup value={contactMethod} onValueChange={setContactMethod} className="space-y-4 mb-8">
                      <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-secondary transition-colors cursor-pointer">
                        <RadioGroupItem value="call" id="call" />
                        <Label htmlFor="call" className="flex items-center gap-2 cursor-pointer">
                          <Phone className="h-5 w-5 text-secondary" /> Appeler
                        </Label>
                      </div>
                      <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-secondary transition-colors cursor-pointer">
                        <RadioGroupItem value="callback" id="callback" />
                        <Label htmlFor="callback" className="flex items-center gap-2 cursor-pointer">
                          <MessageCircle className="h-5 w-5 text-secondary" /> Être rappelé
                        </Label>
                      </div>
                    </RadioGroup>

                    {contactMethod === "call" && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4 p-6 bg-muted rounded-xl">
                        <a href="tel:+212522663166" className="flex items-center justify-center gap-3 text-lg font-bold text-primary hover:text-secondary transition-colors">
                          <Phone className="h-5 w-5" /> +212 5 22 66 31 66
                        </a>
                        <a href="https://wa.me/212661247009" className="flex items-center justify-center gap-3 text-lg font-bold text-primary hover:text-secondary transition-colors">
                          <MessageCircle className="h-5 w-5" /> +212 6 61 24 70 09
                        </a>
                        <p className="text-sm text-muted-foreground">De 8:30 à 18:30 du lundi au vendredi et de 09h à 13h le samedi</p>
                      </motion.div>
                    )}
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between mt-10 pt-6 border-t border-border">
                <Button variant="outline" onClick={goPrev} disabled={step === 1} className="gap-2">
                  <ChevronLeft className="h-4 w-4" /> Précédent
                </Button>
                {step < 4 ? (
                  <Button onClick={goNext} className="gap-2 gradient-navy text-primary-foreground hover:opacity-90">
                    Suivant <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="gap-2 gradient-sky text-primary-foreground hover:opacity-90">
                    <Send className="h-4 w-4" /> Envoyer
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      
    </div>
  );
};

export default Sinistre;