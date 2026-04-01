import { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, TrendingUp, Users, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getDemandes } from "@/app/data/demandesStore";

// Static resource data per ville (centres & techniciens are operational, not derived from demandes)
const RESOURCES: Record<string, { centres: number; techniciens: number }> = {
  Korhogo: { centres: 3, techniciens: 8 },
  Yamoussoukro: { centres: 2, techniciens: 4 },
  Man: { centres: 2, techniciens: 3 },
  Bouaké: { centres: 1, techniciens: 3 },
  Abidjan: { centres: 1, techniciens: 2 },
  Bassam: { centres: 1, techniciens: 2 },
};

const CHART_COLORS = [
  "hsl(215, 55%, 22%)",
  "hsl(207, 60%, 55%)",
  "hsl(207, 75%, 45%)",
  "hsl(200, 70%, 60%)",
  "hsl(210, 10%, 65%)",
  "hsl(215, 40%, 40%)",
];

const anim = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.08 },
});

function parseDate(str: string): Date | null {
  const [d, m, y] = str.split("/").map(Number);
  if (!d || !m || !y) return null;
  return new Date(y, m - 1, d);
}

export function AdminVilles() {
  const demandes = getDemandes();

  // Aggregate per ville
  const villesDetaillees = useMemo(() => {
    const map: Record<string, { total: number; terminees: number; en_cours: number; nouvelles: number; annulees: number }> = {};
    demandes.forEach((d) => {
      if (!map[d.ville]) map[d.ville] = { total: 0, terminees: 0, en_cours: 0, nouvelles: 0, annulees: 0 };
      map[d.ville].total++;
      if (d.statut === "terminee") map[d.ville].terminees++;
      if (d.statut === "en_cours") map[d.ville].en_cours++;
      if (d.statut === "nouvelle") map[d.ville].nouvelles++;
      if (d.statut === "annulee") map[d.ville].annulees++;
    });
    return Object.entries(map)
      .sort(([, a], [, b]) => b.total - a.total)
      .map(([ville, stats]) => ({
        ville,
        demandes: stats.total,
        terminees: stats.terminees,
        en_cours: stats.en_cours,
        nouvelles: stats.nouvelles,
        centres: RESOURCES[ville]?.centres ?? 1,
        techniciens: RESOURCES[ville]?.techniciens ?? 1,
      }));
  }, [demandes]);

  // Monthly evolution (last 3 months) per ville
  const topVilles = villesDetaillees.slice(0, 6).map((v) => v.ville);
  const monthlyByVille = useMemo(() => {
    const now = new Date();
    const months = [2, 1, 0].map((offset) => {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      return {
        label: d.toLocaleDateString("fr-FR", { month: "short" }),
        month: d.getMonth(),
        year: d.getFullYear(),
      };
    });
    return months.map(({ label, month, year }) => {
      const row: Record<string, number | string> = { mois: label };
      topVilles.forEach((v) => { row[v] = 0; });
      demandes.forEach((d) => {
        const dt = parseDate(d.date);
        if (dt && dt.getMonth() === month && dt.getFullYear() === year && topVilles.includes(d.ville)) {
          (row[d.ville] as number)++;
        }
      });
      return row;
    });
  }, [demandes, topVilles]);

  const chartConfig = Object.fromEntries(
    topVilles.map((v, i) => [v, { label: v, color: CHART_COLORS[i % CHART_COLORS.length] }])
  );

  const totalDemandes = villesDetaillees.reduce((s, v) => s + v.demandes, 0);
  const totalCentres = villesDetaillees.reduce((s, v) => s + v.centres, 0);
  const totalTechniciens = villesDetaillees.reduce((s, v) => s + v.techniciens, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-poppins text-foreground">Analyse par ville</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total demandes", value: totalDemandes, icon: MapPin, color: "text-secondary" },
          { label: "Centres actifs", value: totalCentres, icon: Building2, color: "text-accent" },
          { label: "Techniciens", value: totalTechniciens, icon: Users, color: "text-emerald-500" },
        ].map((s, i) => (
          <motion.div key={s.label} {...anim(i)}>
            <Card className="border-border/50">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Monthly chart */}
      {topVilles.length > 0 && (
        <motion.div {...anim(3)}>
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Évolution mensuelle par ville</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart data={monthlyByVille}>
                  <XAxis dataKey="mois" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  {topVilles.map((key, i) => (
                    <Bar
                      key={key}
                      dataKey={key}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                      radius={[4, 4, 0, 0]}
                      stackId="stack"
                    />
                  ))}
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Ville cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villesDetaillees.map((v, i) => {
          const completionRate = v.demandes > 0 ? Math.round((v.terminees / v.demandes) * 100) : 0;
          return (
            <motion.div key={v.ville} {...anim(i + 4)}>
              <Card className="border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h3 className="font-poppins font-semibold text-lg text-foreground">{v.ville}</h3>
                    </div>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> {completionRate}% done
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                    <div className="bg-muted rounded-lg p-2">
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="text-lg font-bold text-foreground">{v.demandes}</p>
                    </div>
                    <div className="bg-muted rounded-lg p-2">
                      <p className="text-xs text-muted-foreground">Centres</p>
                      <p className="text-lg font-bold text-foreground">{v.centres}</p>
                    </div>
                    <div className="bg-muted rounded-lg p-2">
                      <p className="text-xs text-muted-foreground">Techs</p>
                      <p className="text-lg font-bold text-foreground">{v.techniciens}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Taux de complétion</span>
                      <span className="font-medium text-foreground">{completionRate}%</span>
                    </div>
                    <Progress value={completionRate} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}