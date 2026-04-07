"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

const SinistreSchema = z.object({
  clientName: z.string().min(2, "Le nom est trop court"),
  clientPhone: z.string().min(10, "Numéro de téléphone invalide"),
  city: z.string().min(1, "La ville est requise"),
  problemType: z.string().min(1, "Le type de dommage est requis"),
  vehicle: z.string().min(1, "Le véhicule est requis"),
  notes: z.string().optional(),
});

type SinistreInput = z.infer<typeof SinistreSchema>;

export async function createSinistreAction(rawInput: SinistreInput) {
  try {
    const validatedData = SinistreSchema.parse(rawInput);
    
    // Récupérer la session pour lier l'utilisateur si possible
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const request = await prisma.request.create({
      data: {
        ...validatedData,
        userId: session?.user?.id || null,
      },
    });

    revalidatePath("/admin"); // Met à jour le dashboard admin après un nouveau sinistre
    return { success: true, id: request.id };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }
    console.error("Erreur lors de la création du sinistre:", error);
    return { success: false, error: "Erreur lors de l'enregistrement." };
  }
}