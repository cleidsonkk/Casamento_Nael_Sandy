import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminAuth";
import { z } from "zod";

const schema = z.object({
  coupleName: z.string().min(2),
  phrase: z.string().min(2),
  eventDate: z.string().min(4),
  eventTime: z.string().min(3),
  addressLine: z.string().min(2),
  cityStateZip: z.string().min(2),
  themeColor: z.string().min(2).default("olive"),
  heroPhotoUrl: z.string().url().nullable().optional(),
  galleryUrls: z.array(z.string().url()).optional(),
  mapUrl: z.string().url().nullable().optional(),
  rsvpEnabled: z.boolean().optional(),
  pixKey: z.string().nullable().optional(),
  pixCopyPaste: z.string().nullable().optional()
});

export async function GET(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const settings = await prisma.settings.findUnique({ where: { id: "singleton" } });
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });

  const updated = await prisma.settings.upsert({
    where: { id: "singleton" },
    update: {
      ...parsed.data,
      galleryUrls: parsed.data.galleryUrls ?? []
    },
    create: {
      id: "singleton",
      ...parsed.data,
      galleryUrls: parsed.data.galleryUrls ?? []
    }
  });

  return NextResponse.json({ ok: true, settings: updated });
}
