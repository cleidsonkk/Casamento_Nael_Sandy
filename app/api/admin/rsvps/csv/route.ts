import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/adminAuth";

export async function GET(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny as any;

  const rsvps = await prisma.rsvp.findMany({ orderBy: { createdAt: "desc" } });

  const header = ["name", "phone", "status", "guestsCount", "message", "createdAt"].join(",");
  const rows = rsvps.map((r) => {
    const safe = (v: any) => `"${String(v ?? "").replaceAll('"', '""')}"`;
    return [safe(r.name), safe(r.phone), safe(r.status), safe(r.guestsCount), safe(r.message ?? ""), safe(r.createdAt.toISOString())].join(",");
  });

  const csv = [header, ...rows].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rsvps.csv"'
    }
  });
}
