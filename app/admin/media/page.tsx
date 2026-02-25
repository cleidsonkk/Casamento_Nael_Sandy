"use client";

import { AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import Image from "next/image";
import { useEffect, useState } from "react";

type Settings = {
  heroPhotoUrl: string | null;
  galleryUrls: string[];
};

export default function AdminMedia() {
  const [s, setS] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function load(password: string) {
    setMsg(null);
    const res = await fetch("/api/admin/settings", { headers: { authorization: `Bearer ${password}` } });
    if (!res.ok) throw new Error();
    const j = await res.json();
    setS({ heroPhotoUrl: j.settings?.heroPhotoUrl ?? null, galleryUrls: j.settings?.galleryUrls ?? [] });
  }

  async function save(password: string, patch: Partial<Settings>) {
    if (!s) return;
    setMsg(null);
    // precisamos do settings completo: buscar e mandar update unificado
    const resGet = await fetch("/api/admin/settings", { headers: { authorization: `Bearer ${password}` } });
    if (!resGet.ok) return setMsg("Não autorizado.");
    const j = await resGet.json();
    const full = { ...j.settings, ...patch };
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", authorization: `Bearer ${password}` },
      body: JSON.stringify(full)
    });
    if (!res.ok) return setMsg("Erro ao salvar.");
    setS({ heroPhotoUrl: full.heroPhotoUrl ?? null, galleryUrls: full.galleryUrls ?? [] });
    setMsg("Salvo ✅");
  }

  async function upload(password: string, file: File) {
    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      headers: { authorization: `Bearer ${password}` },
      body: fd
    });

    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j?.error || "Falha no upload.");
    return j.url as string;
  }

  return (
    <AdminShell title="Fotos">
      {(password) => (
        <div>
          <SectionTitle title="Fotos" subtitle="Faça upload no Blob e selecione a foto principal e a galeria." />

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => load(password)}>Carregar</Button>
          </div>

          {msg && <p className="mt-4 text-sm text-olive-700">{msg}</p>}

          {!s ? (
            <p className="mt-8 text-sm text-olive-700">Clique em “Carregar”.</p>
          ) : (
            <div className="mt-8 grid gap-6">
              <div className="rounded-3xl border border-olive-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-olive-950">Foto do Hero (principal)</h2>
                <p className="mt-1 text-sm text-olive-700">Recomendado: vertical 4:5, boa qualidade.</p>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <div className="h-44 w-36 overflow-hidden rounded-2xl border border-olive-200 bg-olive-50">
                    {s.heroPhotoUrl ? (
                      <Image src={s.heroPhotoUrl} alt="Hero" width={360} height={440} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-olive-700">Sem foto</div>
                    )}
                  </div>

                  <div className="min-w-[260px]">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setBusy(true);
                        setMsg(null);
                        try {
                          const url = await upload(password, file);
                          await save(password, { heroPhotoUrl: url });
                        } catch (err: any) {
                          setMsg(err?.message || "Erro.");
                        } finally {
                          setBusy(false);
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <p className="mt-2 text-xs text-olive-700">
                      {busy ? "Enviando..." : "Escolha um arquivo e ele será enviado e definido como Hero."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-olive-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-olive-950">Galeria (opcional)</h2>
                <p className="mt-1 text-sm text-olive-700">Você pode adicionar várias fotos.</p>

                <div className="mt-4">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={async (e) => {
                      const files = Array.from(e.target.files ?? []);
                      if (!files.length) return;
                      setBusy(true);
                      setMsg(null);
                      try {
                        const urls: string[] = [];
                        for (const f of files) {
                          urls.push(await upload(password, f));
                        }
                        await save(password, { galleryUrls: [...(s.galleryUrls ?? []), ...urls] });
                      } catch (err: any) {
                        setMsg(err?.message || "Erro.");
                      } finally {
                        setBusy(false);
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                  <p className="mt-2 text-xs text-olive-700">{busy ? "Enviando..." : "Envie fotos para a galeria."}</p>
                </div>

                {s.galleryUrls?.length ? (
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {s.galleryUrls.map((url) => (
                      <div key={url} className="rounded-2xl border border-olive-200 bg-olive-50 p-2">
                        <div className="aspect-square overflow-hidden rounded-xl">
                          <Image src={url} alt="Galeria" width={420} height={420} className="h-full w-full object-cover" />
                        </div>
                        <button
                          className="mt-2 w-full rounded-xl border border-olive-200 bg-white px-3 py-2 text-xs text-olive-900 hover:bg-olive-50"
                          onClick={async () => {
                            const next = s.galleryUrls.filter((x) => x !== url);
                            await save(password, { galleryUrls: next });
                          }}
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-6 text-sm text-olive-700">Sem fotos na galeria.</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
