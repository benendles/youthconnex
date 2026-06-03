import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { name, email, password, role, phone, region, city } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      role: role || "YOUTH",
      phone: phone || null,
      region: region || null,
      city: city || null,
    },
  });

  await createSession({ userId: user.id, email: user.email, role: user.role, name: user.name });

  return NextResponse.json({ success: true, user: { id: user.id, name: user.name, role: user.role } });
}
