import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search, Filter, Eye, MoreHorizontal, FileText, Clock, CheckCircle2,
  AlertCircle, Plus, Pencil, Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  getDemandes, saveDemandes, nextId, todayStr,
  type Demande, type Statut,
} from "@/app/data/demandesStore";

const statutConfig: Record<Statut, { label: string; variant: "default" | "secondary" | "outline" | "destructive"; icon: typeof Clock }> = {
  nouvelle: { label: "Nouvelle", variant: "default", icon: AlertCircle },
  en_cours: { label: "En cours", variant: "secondary", icon: Clock },
  terminee: { label: "Terminée", variant: "outline", icon: CheckCircle2 },
  annulee: { label: "Annulée", variant: "destructive", icon: FileText },
};

const VILLES = ["Abidjan", "Yamoussoukro", "Bouaké", "Daloa", "San-Pédro", "Korhogo", "Gagnoa", "Dimbokro", "Autre"];
const TYPES = ["Pare-brise", "Vitre latérale", "Lunette arrière", "Toit ouvrant", "Autre"];

const EMPTY_FORM: Omit<Demande, "id" | "date"> = {
  client: "", tel: "", email: "", ville: "", type: "",
  vehicule: "", statut: "nouvelle", assurance: "", notes: "",
};

export function AdminDemandes() {
  const [demandes, setDemandes] = useState<Demande[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState<string>("all");
  const [filterVille, setFilterVille] = useState<string>("all");

  // Dialogs
  const [viewTarget, setViewTarget] = useState<Demande | null>(null);
  const [editTarget, setEditTarget] = useState<Demande | null>(null); // null = new
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Demande | null>(null);

  const [form, setForm] = useState<Omit<Demande, "id" | "date">>(EMPTY_FORM);

  // Load from localStorage on mount
  useEffect(() => {
    setDemandes(getDemandes());
  }, []);

  // Persist whenever demandes changes
  function persist(next: Demande[]) {
    setDemandes(next);
    saveDemandes(next);
  }

  // ---------- CRUD ----------
  function openCreate() {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(d: Demande) {
    setEditTarget(d);
    const { id: _id, date: _date, ...rest } = d;
    setForm(rest);
    setShowForm(true);
  }

  function handleSave() {
    if (!form.client || !form.ville || !form.type) return; // basic validation
    if (editTarget) {
      persist(demandes.map((d) => d.id === editTarget.id ? { ...editTarget, ...form } : d));
    } else {
      const newDemande: Demande = {
        id: nextId(demandes),
        date: todayStr(),
        ...form,
      };
      persist([newDemande, ...demandes]);
    }
    setShowForm(false);
  }

  function handleDelete() {
    if (!deleteTarget) return;
    persist(demandes.filter((d) => d.id !== deleteTarget.id));
    setDeleteTarget(null);
    if (viewTarget?.id === deleteTarget.id) setViewTarget(null);
  }

  function updateStatut(id: string, statut: Statut) {
    persist(demandes.map((d) => d.id === id ? { ...d, statut } : d));
    if (viewTarget?.id === id) setViewTarget((v) => v ? { ...v, statut } : v);
  }

  // ---------- filtering ----------
  const filtered = demandes.filter((d) => {
    const matchSearch =
      d.client.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase());
    const matchStatut = filterStatut === "all" || d.statut === filterStatut;
    const matchVille = filterVille === "all" || d.ville === filterVille;
    return matchSearch && matchStatut && matchVille;
  });

  const villes = [...new Set(demandes.map((d) => d.ville))].sort();
  const counts = {
    all: demandes.length,
    nouvelle: demandes.filter((d) => d.statut === "nouvelle").length,
    en_cours: demandes.filter((d) => d.statut === "en_cours").length,
    terminee: demandes.filter((d) => d.statut === "terminee").length,
    annulee: demandes.filter((d) => d.statut === "annulee").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-poppins text-foreground">Gestion des demandes</h1>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="text-sm">{filtered.length} résultats</Badge>
          <Button size="sm" onClick={openCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Nouvelle demande
          </Button>
        </div>
      </div>

      {/* Quick stat tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(["all", "nouvelle", "en_cours", "terminee", "annulee"] as const).map((key) => {
          const labels: Record<string, string> = { all: "Toutes", nouvelle: "Nouvelles", en_cours: "En cours", terminee: "Terminées", annulee: "Annulées" };
          return (
            <motion.button
              key={key}
              whileTap={{ scale: 0.97 }}
              onClick={() => setFilterStatut(key)}
              className={`rounded-xl p-3 text-left transition-all border ${
                filterStatut === key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border/50 hover:border-primary/30"
              }`}
            >
              <p className="text-xs opacity-70">{labels[key]}</p>
              <p className="text-xl font-bold">{counts[key]}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou réf..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterVille} onValueChange={setFilterVille}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Ville" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les villes</SelectItem>
                {villes.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Réf</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead className="hidden md:table-cell">Ville</TableHead>
                  <TableHead className="hidden sm:table-cell">Type</TableHead>
                  <TableHead className="hidden lg:table-cell">Véhicule</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-10">
                      Aucune demande trouvée
                    </TableCell>
                  </TableRow>
                )}
                {filtered.map((d) => {
                  const sc = statutConfig[d.statut];
                  return (
                    <TableRow key={d.id} className="cursor-pointer" onClick={() => setViewTarget(d)}>
                      <TableCell className="font-mono text-sm font-medium text-primary">{d.id}</TableCell>
                      <TableCell className="font-medium">{d.client}</TableCell>
                      <TableCell className="hidden md:table-cell">{d.ville}</TableCell>
                      <TableCell className="hidden sm:table-cell">{d.type}</TableCell>
                      <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">{d.vehicule}</TableCell>
                      <TableCell>
                        <Badge variant={sc.variant}>
                          <sc.icon className="h-3 w-3 mr-1" />{sc.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">{d.date}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setViewTarget(d); }}>
                              <Eye className="h-4 w-4 mr-2" /> Voir détails
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); openEdit(d); }}>
                              <Pencil className="h-4 w-4 mr-2" /> Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={(e) => { e.stopPropagation(); setDeleteTarget(d); }}
                            >
                              <Trash2 className="h-4 w-4 mr-2" /> Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* ── View detail dialog ── */}
      <Dialog open={!!viewTarget} onOpenChange={() => setViewTarget(null)}>
        <DialogContent className="max-w-lg">
          {viewTarget && (
            <>
              <DialogHeader>
                <DialogTitle className="font-poppins">Demande {viewTarget.id}</DialogTitle>
                <DialogDescription>Détails de la demande</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-muted-foreground">Client</p><p className="font-medium">{viewTarget.client}</p></div>
                <div><p className="text-muted-foreground">Téléphone</p><p className="font-medium">{viewTarget.tel}</p></div>
                <div><p className="text-muted-foreground">Email</p><p className="font-medium">{viewTarget.email}</p></div>
                <div><p className="text-muted-foreground">Ville</p><p className="font-medium">{viewTarget.ville}</p></div>
                <div><p className="text-muted-foreground">Véhicule</p><p className="font-medium">{viewTarget.vehicule}</p></div>
                <div><p className="text-muted-foreground">Type</p><p className="font-medium">{viewTarget.type}</p></div>
                <div><p className="text-muted-foreground">Assurance</p><p className="font-medium">{viewTarget.assurance}</p></div>
                <div><p className="text-muted-foreground">Date</p><p className="font-medium">{viewTarget.date}</p></div>
                <div>
                  <p className="text-muted-foreground mb-1">Statut</p>
                  <Select value={viewTarget.statut} onValueChange={(v) => updateStatut(viewTarget.id, v as Statut)}>
                    <SelectTrigger className="h-8 w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(statutConfig).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {viewTarget.notes && (
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Notes</p>
                    <p className="font-medium">{viewTarget.notes}</p>
                  </div>
                )}
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" size="sm" onClick={() => { setViewTarget(null); openEdit(viewTarget); }}>
                  <Pencil className="h-4 w-4 mr-2" /> Modifier
                </Button>
                <Button variant="destructive" size="sm" onClick={() => { setViewTarget(null); setDeleteTarget(viewTarget); }}>
                  <Trash2 className="h-4 w-4 mr-2" /> Supprimer
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Create / Edit form dialog ── */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-poppins">
              {editTarget ? `Modifier ${editTarget.id}` : "Nouvelle demande"}
            </DialogTitle>
            <DialogDescription>
              {editTarget ? "Mettre à jour les informations." : "Remplir les informations de la demande."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {/* Client */}
            <div className="col-span-2 space-y-1">
              <Label>Nom client *</Label>
              <Input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Téléphone</Label>
              <Input value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Email</Label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            {/* Ville */}
            <div className="space-y-1">
              <Label>Ville *</Label>
              <Select value={form.ville} onValueChange={(v) => setForm({ ...form, ville: v })}>
                <SelectTrigger><SelectValue placeholder="Choisir…" /></SelectTrigger>
                <SelectContent>
                  {VILLES.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {/* Type */}
            <div className="space-y-1">
              <Label>Type *</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue placeholder="Choisir…" /></SelectTrigger>
                <SelectContent>
                  {TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Véhicule</Label>
              <Input value={form.vehicule} onChange={(e) => setForm({ ...form, vehicule: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Assurance</Label>
              <Input value={form.assurance} onChange={(e) => setForm({ ...form, assurance: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Statut</Label>
              <Select value={form.statut} onValueChange={(v) => setForm({ ...form, statut: v as Statut })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(statutConfig).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Notes</Label>
              <Textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowForm(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={!form.client || !form.ville || !form.type}>
              {editTarget ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Delete confirm dialog ── */}
      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Supprimer définitivement la demande <strong>{deleteTarget?.id}</strong> ({deleteTarget?.client}) ?
              Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Annuler</Button>
            <Button variant="destructive" onClick={handleDelete}>Supprimer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}