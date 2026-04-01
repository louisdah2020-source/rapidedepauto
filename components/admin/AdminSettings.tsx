import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/app/contexts/AuthContext";

const NOTIF_KEY = "rad_notif_prefs";
const SESSION_KEY = "rad_user";
const USERS_KEY = "rad_users";

interface NotifPrefs {
  newDemande: boolean;
  urgent: boolean;
  daily: boolean;
  weekly: boolean;
}

function loadNotifPrefs(): NotifPrefs {
  try {
    const saved = localStorage.getItem(NOTIF_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { newDemande: true, urgent: true, daily: false, weekly: true };
}

const anim = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.08 },
});

export function AdminSettings() {
  const { user, logout } = useAuth();

  // Profile state
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  // Notification prefs state
  const [notif, setNotif] = useState<NotifPrefs>(loadNotifPrefs);

  // Security
  const [twoFa, setTwoFa] = useState(false);

  // ---- Save profile to localStorage ----
  function handleSaveProfile() {
    if (!user) return;
    // Update session
    const updatedUser = { ...user, name, email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

    // Update in users store
    try {
      const users: Array<Record<string, string>> = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      const next = users.map((u) =>
        u.id === user.id
          ? { ...u, name, email, ...(password ? { password } : {}) }
          : u
      );
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
    } catch {}

    setPassword("");
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }

  // ---- Save notif prefs ----
  function updateNotif(key: keyof NotifPrefs, val: boolean) {
    const next = { ...notif, [key]: val };
    setNotif(next);
    localStorage.setItem(NOTIF_KEY, JSON.stringify(next));
  }

  const notifItems: { key: keyof NotifPrefs; label: string; desc: string }[] = [
    { key: "newDemande", label: "Nouvelle demande reçue", desc: "Recevoir une alerte pour chaque nouvelle demande" },
    { key: "urgent", label: "Demandes urgentes", desc: "Alertes pour les demandes prioritaires" },
    { key: "daily", label: "Rapport quotidien", desc: "Résumé des demandes du jour par email" },
    { key: "weekly", label: "Rapport hebdomadaire", desc: "Statistiques de la semaine" },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold font-poppins text-foreground">Paramètres</h1>

      {/* Profile */}
      <motion.div {...anim(0)}>
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> Profil administrateur
            </CardTitle>
            <CardDescription>Gérer les informations de votre compte</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nom</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Nouveau mot de passe <span className="text-muted-foreground text-xs">(laisser vide pour ne pas changer)</span></Label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button className="bg-primary text-primary-foreground gap-2" onClick={handleSaveProfile}>
              <Save className="h-4 w-4" />
              {profileSaved ? "Enregistré ✓" : "Enregistrer"}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div {...anim(1)}>
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="h-5 w-5 text-secondary" /> Notifications
            </CardTitle>
            <CardDescription>Configurer les alertes (sauvegardé automatiquement)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {notifItems.map((n, i) => (
              <div key={n.key}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{n.label}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch
                    checked={notif[n.key]}
                    onCheckedChange={(val) => updateNotif(n.key, val)}
                  />
                </div>
                {i < notifItems.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Security */}
      <motion.div {...anim(2)}>
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" /> Sécurité
            </CardTitle>
            <CardDescription>Options de sécurité du compte</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Authentification à deux facteurs</p>
                <p className="text-xs text-muted-foreground">Ajouter une couche de sécurité supplémentaire</p>
              </div>
              <Switch checked={twoFa} onCheckedChange={setTwoFa} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Sessions actives</p>
                <p className="text-xs text-muted-foreground">1 session active actuellement</p>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>Déconnecter</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}