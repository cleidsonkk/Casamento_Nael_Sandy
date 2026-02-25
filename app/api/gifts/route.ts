import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { releaseExpiredReservations } from "@/lib/reservations";

export async function GET() {
  await releaseExpiredReservations();

  const settings = await prisma.settings.findUnique({ where: { id: "singleton" } });

  const gifts = await prisma.gift.findMany({
    where: { active: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
  });

  return NextResponse.json({
    gifts,
    defaultPixKey: settings?.pixKey ?? null,
    defaultPixCopyPaste: settings?.pixCopyPaste ?? null
  });
}
