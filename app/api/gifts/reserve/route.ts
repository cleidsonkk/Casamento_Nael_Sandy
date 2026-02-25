import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { releaseExpiredReservations } from "@/lib/reservations";
import { normalizePhone } from "@/lib/format";

const schema = z.object({
  giftId: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().min(8)
});

const RESERVE_MINUTES = 120;

export async function POST(req: Request) {
  await releaseExpiredReservations();

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const { giftId, name } = parsed.data;
  const phone = normalizePhone(parsed.data.phone);

  const gift = await prisma.gift.findUnique({ where: { id: giftId } });
  if (!gift) return NextResponse.json({ error: "Presente não encontrado." }, { status: 404 });

  if (gift.reserveExpiresAt && gift.reserveExpiresAt > new Date()) {
    return NextResponse.json({ error: "Este presente já está reservado no momento." }, { status: 409 });
  }

  const expires = new Date(Date.now() + RESERVE_MINUTES * 60 * 1000);

  const updated = await prisma.gift.update({
    where: { id: giftId },
    data: {
      reservedByName: name,
      reservedByPhone: phone,
      reservedAt: new Date(),
      reserveExpiresAt: expires
    }
  });

  return NextResponse.json({ ok: true, gift: updated });
}
