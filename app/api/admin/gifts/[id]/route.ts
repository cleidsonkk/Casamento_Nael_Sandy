import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminAuth";
import { z } from "zod";

const updateSchema = z.object({
  title: z.string().min(2).optional(),
  category: z.enum(["HOME", "KITCHEN", "HONEYMOON", "TRAVEL", "OTHER"]).optional(),
  description: z.string().max(2000).nullable().optional(),
  imageUrl: z.string().url().optional(),
  priceCents: z.number().int().min(0).optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
  pixKey: z.string().nullable().optional(),
  pixCopyPaste: z.string().nullable().optional(),
  link: z.string().url().nullable().optional()
});

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const body = await req.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });

  const gift = await prisma.gift.update({ where: { id: params.id }, data: parsed.data });
  return NextResponse.json({ ok: true, gift });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  await prisma.gift.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
