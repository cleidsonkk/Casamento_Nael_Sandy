import { NextResponse } from "next/server";

export function assertAdmin(req: Request) {
  const expected = process.env.ADMIN_PASSWORD || "";
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!expected || token !== expected) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }
  return null;
}
