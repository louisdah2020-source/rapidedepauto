// // app/api/auth/[...all]/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import bcrypt from "bcrypt";
// import { prisma } from "@/lib/prisma";


// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const { action } = body;

//     if (action === "login") {
//       const { email, password } = body;
//       const user = await prisma.user.findUnique({ where: { email } });

//       if (!user) return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 401 });

//       const isValid = await bcrypt.compare(password, user.password);
//       if (!isValid) return NextResponse.json({ error: "Mot de passe incorrect" }, { status: 401 });

//       // ici tu peux créer un token JWT ou session
//       return NextResponse.json({ message: "Connecté", user: { id: user.id, email: user.email, name: user.name, phone: user.phone } });
//     }

//     if (action === "signup") {
//       const { name, email, password, phone } = body;

//       const existing = await prisma.user.findUnique({ where: { email } });
//       if (existing) return NextResponse.json({ error: "Email déjà utilisé" }, { status: 400 });

//       const hashed = await bcrypt.hash(password, 10);
//       const user = await prisma.user.create({
//         data: { name, email, password: hashed, phone },
//       });

//       return NextResponse.json({ message: "Compte créé", user: { id: user.id, email: user.email, name: user.name, phone: user.phone } });
//     }

//     return NextResponse.json({ error: "Action inconnue" }, { status: 400 });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
//   }
// }