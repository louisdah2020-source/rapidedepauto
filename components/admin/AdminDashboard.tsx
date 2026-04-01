import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  FileText, CalendarDays, Clock, CheckCircle2, TrendingUp, BarChart3, MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell } from "recharts";
import { getDemandes } from "@/app/data/demandesStore";
import type { Demande } from "@/app/data/demandesStore";

const chartConfig = { demandes: { label: "Demandes", color: "hsl(207, 60%, 55%)" } };

const PIE_COLORS: Record<string, string> = {
  "Pare-brise": "hsl(215, 55%, 22%)",
  "Vitre latérale": "hsl(207, 60%, 55%)",
  "Lunette arrière": "hsl(207, 75%, 45%)",
  "Toit ouvrant": "hsl(200, 70%, 60%)",
  "Autre": "hsl(210, 10%, 75%)",
};

const STATUT_BADGE: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  nouvelle: { label: "Nouvelle", variant: "default" },
  en_cours: { label: "En cours", variant: "secondary" },
  terminee: { label: "Terminée", variant: "outline" },
  annulee: { label: "Annulée", variant: "destructive" },
};

const DAY_LABELS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

function parseDate(str: string): Date | null {
  const [d, m, y] = str.split("/").map(Number);
  if (!d || !m || !y) return null;
  return new Date(y, m - 1, d);
}

const anim = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.08 },
});

export function AdminDashboard() {
  const demandes = getDemandes();

  // ---------- derived stats ----------
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayStr = [
    String(today.getDate()).padStart(2, "0"),
    String(today.getMonth() + 1).padStart(2, "0"),
    today.getFullYear(),
  ].join("/");

  const todayCount = demandes.filter((d) => d.date === todayStr).length;

  // current month
  const monthCount = demandes.filter((d) => {
    const dt = parseDate(d.date);
    return dt && dt.getMonth() === today.getMonth() && dt.getFullYear() === today.getFullYear();
  }).length;

  const inProgress = demandes.filter((d) => d.statut === "en_cours").length;
  const done = demandes.filter((d) => d.statut === "terminee").length;
  const completionRate = demandes.length ? ((done / demandes.length) * 100).toFixed(1) : "0";

  const statsCards = [
    { label: "Demandes aujourd'hui", value: todayCount, icon: CalendarDays, trend: "Aujourd'hui", color: "text-secondary" },
    { label: "Demandes ce mois", value: monthCount, icon: FileText, trend: "Ce mois", color: "text-accent" },
    { label: "En cours", value: inProgress, icon: Clock, trend: `${demandes.filter((d) => d.statut === "nouvelle").length} nouvelles`, color: "text-amber-500" },
    { label: "Terminées", value: done, icon: CheckCircle2, trend: `${completionRate}% taux`, color: "text-emerald-500" },
  ];

  // ---------- weekly bar chart ----------
  const weekData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = [
        String(d.getDate()).padStart(2, "0"),
        String(d.getMonth() + 1).padStart(2, "0"),
        d.getFullYear(),
      ].join("/");
      counts[key] = 0;
    }
    demandes.forEach((d) => {
      if (counts[d.date] !== undefined) counts[d.date]++;
    });
    return Object.entries(counts).map(([dateStr, val]) => {
      const dt = parseDate(dateStr)!;
      return { jour: DAY_LABELS[dt.getDay()], demandes: val };
    });
  }, [demandes, today]);

  // ---------- pie chart by type ----------
  const pieData = useMemo(() => {
    const counts: Record<string, number> = {};
    demandes.forEach((d) => {
      counts[d.type] = (counts[d.type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: PIE_COLORS[name] || PIE_COLORS["Autre"],
    }));
  }, [demandes]);

  // ---------- cities bar data ----------
  const villesData = useMemo(() => {
    const counts: Record<string, number> = {};
    demandes.forEach((d) => { counts[d.ville] = (counts[d.ville] || 0) + 1; });
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([ville, count]) => ({
        ville,
        demandes: count,
        pourcentage: Math.round((count / demandes.length) * 100),
      }));
  }, [demandes]);

  // ---------- recent 5 ----------
  const recentDemandes: Demande[] = [...demandes]
    .sort((a, b) => {
      const da = parseDate(a.date)?.getTime() ?? 0;
      const db = parseDate(b.date)?.getTime() ?? 0;
      return db - da;
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-poppins text-foreground">Tableau de bord</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((s, i) => (
          <motion.div key={s.label} {...anim(i)}>
            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardContent className="p-5 flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{s.value}</p>
                  <p className={`text-xs mt-1 ${s.color}`}>
                    <TrendingUp className="inline h-3 w-3 mr-1" />{s.trend}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div {...anim(4)} className="lg:col-span-2">
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-secondary" /> Demandes cette semaine
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-65 w-full">
                <BarChart data={weekData}>
                  <XAxis dataKey="jour" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="demandes" fill="hsl(207, 60%, 55%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...anim(5)}>
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Types de dommages</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-65 w-full">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, percent }) => `${name} ${Math.round(percent * 100)}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Villes + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div {...anim(6)}>
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" /> Villes actives
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {villesData.map((v) => (
                <div key={v.ville} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-sm font-medium text-foreground w-24">{v.ville}</span>
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${v.pourcentage}%` }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="h-full rounded-full gradient-sky"
                      />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-foreground ml-3 w-8 text-right">{v.demandes}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...anim(7)} className="lg:col-span-2">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Dernières demandes</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Réf</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead className="hidden md:table-cell">Ville</TableHead>
                    <TableHead className="hidden sm:table-cell">Type</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentDemandes.map((d) => {
                    const sc = STATUT_BADGE[d.statut] ?? STATUT_BADGE.nouvelle;
                    return (
                      <TableRow key={d.id}>
                        <TableCell className="font-mono text-sm font-medium">{d.id}</TableCell>
                        <TableCell>{d.client}</TableCell>
                        <TableCell className="hidden md:table-cell">{d.ville}</TableCell>
                        <TableCell className="hidden sm:table-cell">{d.type}</TableCell>
                        <TableCell>
                          <Badge variant={sc.variant}>{sc.label}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{d.date}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}