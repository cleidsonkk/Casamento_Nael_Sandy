import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminAuth";
import { z } from "zod";

const createSchema = z.object({
  title: z.string().min(2),
  category: z.enum(["HOME", "KITCHEN", "HONEYMOON", "TRAVEL", "OTHER"]).default("OTHER"),
  description: z.string().max(2000).nullable().optional(),
  imageUrl: z.string().url(),
  priceCents: z.number().int().min(0),
  active: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
  pixKey: z.string().nullable().optional(),
  pixCopyPaste: z.string().nullable().optional(),
  link: z.string().url().nullable().optional()
});

export async function GET(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const gifts = await prisma.gift.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ gifts });
}

export async function POST(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });

  const gift = await prisma.gift.create({ data: parsed.data });
  return NextResponse.json({ ok: true, gift });
}
