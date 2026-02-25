import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { normalizePhone } from "@/lib/format";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  guestsCount: z.number().int().min(0).max(20),
  status: z.enum(["YES", "NO"]),
  message: z.string().max(1000).optional().nullable()
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const data = parsed.data;
  const phone = normalizePhone(data.phone);

  const rsvp = await prisma.rsvp.upsert({
    where: { phone },
    update: {
      name: data.name,
      guestsCount: data.guestsCount,
      status: data.status,
      message: data.message ?? null
    },
    create: {
      name: data.name,
      phone,
      guestsCount: data.guestsCount,
      status: data.status,
      message: data.message ?? null
    }
  });

  return NextResponse.json({ ok: true, rsvpId: rsvp.id });
}
