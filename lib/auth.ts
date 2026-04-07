import { betterAuth } from "better-auth";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prisma,
  secret: process.env.BETTER_AUTH_SECRET,
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "USER" },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
});