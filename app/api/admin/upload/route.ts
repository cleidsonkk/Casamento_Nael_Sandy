import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { assertAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const deny = assertAdmin(req);
  if (deny) return deny;

  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "Arquivo ausente" }, { status: 400 });

  // Apenas imagens

  // Limite simples: 8MB
  const maxBytes = 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    return NextResponse.json({ error: "Imagem muito grande. Use até 8MB." }, { status: 400 });
  }

  // Apenas imagens
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Envie um arquivo de imagem." }, { status: 400 });
  }

  const safeName = `${Date.now()}-${file.name}`.replaceAll(" ", "_");

  const blob = await put(safeName, file, {
    access: "public",
    addRandomSuffix: true
  });

  return NextResponse.json({ ok: true, url: blob.url });
}
