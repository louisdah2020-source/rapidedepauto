import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar, Car, MapPin, Phone, User } from "lucide-react";

export default async function AdminDashboard() {
  // 1. Vérification de la session côté serveur
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth");
  }

  // 2. Récupération des demandes depuis Prisma
  const requests = await prisma.request.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Admin</h1>
          <p className="text-muted-foreground">
            Bienvenue, {session.user.name}. Gérez les demandes d'assistance en temps réel.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Demandes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{requests.length}</div>
            </CardContent>
          </Card>
          {/* Tu pourras ajouter d'autres stats ici (en attente, terminées, etc.) */}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Dernières Demandes de Sinistre</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Véhicule</TableHead>
                  <TableHead>Localisation</TableHead>
                  <TableHead>Type de Panne</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                      Aucune demande pour le moment.
                    </TableCell>
                  </TableRow>
                ) : (
                  requests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1"><User className="h-3 w-3"/> {req.clientName}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="h-3 w-3"/> {req.clientPhone}</span>
                        </div>
                      </TableCell>
                      <TableCell className="flex items-center gap-1 mt-2"><Car className="h-4 w-4"/> {req.vehicle}</TableCell>
                      <TableCell><span className="flex items-center gap-1"><MapPin className="h-4 w-4"/> {req.city || "N/A"}</span></TableCell>
                      <TableCell>{req.problemType}</TableCell>
                      <TableCell className="text-xs">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3"/> {new Date(req.createdAt).toLocaleDateString('fr-FR')}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={req.status === "NEW" ? "default" : "secondary"}>{req.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}