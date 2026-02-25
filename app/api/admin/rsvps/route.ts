import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminAuth";

export async function GET(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const rsvps = await prisma.rsvp.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ rsvps });
}
