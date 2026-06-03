import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const sector = searchParams.get("sector") || undefined;
  const region = searchParams.get("region") || undefined;
  const type = searchParams.get("type") || undefined;

  const opportunities = await prisma.opportunity.findMany({
    where: {
      isActive: true,
      ...(sector ? { sector: sector as never } : {}),
      ...(region ? { region } : {}),
      ...(type ? { type: type as never } : {}),
    },
    include: { employer: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ opportunities });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    title, description, sector, type, region, city,
    latitude, longitude, slots, deadline, contactEmail,
    contactPhone, isStateFunded, employerId,
  } = body;

  if (!title || !description || !sector || !type || !region || !city || !employerId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const opportunity = await prisma.opportunity.create({
    data: {
      title,
      description,
      sector,
      type,
      region,
      city,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      slots: parseInt(slots) || 1,
      deadline: deadline ? new Date(deadline) : null,
      contactEmail: contactEmail || null,
      contactPhone: contactPhone || null,
      isStateFunded: isStateFunded === true,
      employerId,
    },
  });

  return NextResponse.json({ opportunity }, { status: 201 });
}
