import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || (() => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("❌ DATABASE_URL est manquante dans le fichier .env");
    throw new Error("DATABASE_URL is required");
  }

  const libsql = createClient({
    url: url,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  const adapter = new PrismaLibSql(libsql);
  
  return new PrismaClient({
    adapter,
    log: ["query"],
  });
})();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;