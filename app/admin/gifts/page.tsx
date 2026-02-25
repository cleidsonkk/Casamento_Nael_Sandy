"use client";

import { AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { brl } from "@/lib/format";
import Image from "next/image";
import { useEffect, useState } from "react";

type Gift = {
  id: string;
  title: string;
  category: "HOME" | "KITCHEN" | "HONEYMOON" | "TRAVEL" | "OTHER";
  description: string | null;
  imageUrl: string;
  priceCents: number;
  active: boolean;
  sortOrder: number;
  pixKey: string | null;
  pixCopyPaste: string | null;
  link: string | null;
};

const categoryLabel: Record<Gift["category"], string> = {
  HOME: "Casa",
  KITCHEN: "Cozinha",
  HONEYMOON: "Lua de mel",
  TRAVEL: "Viagem",
  OTHER: "Outros"
};

function centsFromBRL(v: string) {
  // aceita "399,90" ou "399.90" ou "399"
  const s = v.replace(/\./g, "").replace(",", ".").trim();
  const n = Number(s);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100);
}

export default function AdminGifts() {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // form (novo)
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Gift["category"]>("KITCHEN");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("399,00");
  const [sortOrder, setSortOrder] = useState("0");
  const [imageUrl, setImageUrl] = useState<string>(""); // obrigatório

  async function load(password: string) {
    setMsg(null);
    const res = await fetch("/api/admin/gifts", { headers: { authorization: `Bearer ${password}` } });
    if (!res.ok) return setMsg("Não autorizado.");
    const j = await res.json();
    setGifts(j.gifts || []);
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

  async function create(password: string) {
    setMsg(null);
    if (!imageUrl) return setMsg("Imagem do presente é obrigatória.");
    const res = await fetch("/api/admin/gifts", {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: `Bearer ${password}` },
      body: JSON.stringify({
        title: title.trim(),
        category,
        description: description.trim() || null,
        imageUrl,
        priceCents: centsFromBRL(price),
        active: true,
        sortOrder: Number(sortOrder || 0)
      })
    });

    const j = await res.json().catch(() => ({}));
    if (!res.ok) return setMsg(j?.error || "Erro ao criar.");

    setTitle("");
    setDescription("");
    setPrice("399,00");
    setSortOrder("0");
    setImageUrl("");
    await load(password);
    setMsg("Presente criado ✅");
  }

  async function update(password: string, id: string, patch: Partial<Gift>) {
    setMsg(null);
    const res = await fetch(`/api/admin/gifts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", authorization: `Bearer ${password}` },
      body: JSON.stringify(patch)
    });

    if (!res.ok) return setMsg("Erro ao atualizar.");
    await load(password);
    setMsg("Atualizado ✅");
  }

  async function remove(password: string, id: string) {
    setMsg(null);
    const res = await fetch(`/api/admin/gifts/${id}`, {
      method: "DELETE",
      headers: { authorization: `Bearer ${password}` }
    });
    if (!res.ok) return setMsg("Erro ao deletar.");
    await load(password);
    setMsg("Removido ✅");
  }

  return (
    <AdminShell title="Presentes">
      {(password) => (
        <div>
          <SectionTitle title="Presentes" subtitle="Crie/edite presentes com imagem obrigatória e valor em R$." />

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => load(password)}>Carregar</Button>
          </div>

          {msg && <p className="mt-4 text-sm text-olive-700">{msg}</p>}

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-olive-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-olive-950">Novo presente</h2>
              <p className="mt-1 text-sm text-olive-700">Imagem obrigatória (recomendado PNG com transparência, estilo “kit digital”).</p>

              <div className="mt-5 grid gap-4">
                <div>
                  <label className="text-sm font-medium text-olive-900">Título</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-olive-900">Categoria</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                    >
                      <option value="KITCHEN">Cozinha</option>
                      <option value="HOME">Casa</option>
                      <option value="HONEYMOON">Lua de mel</option>
                      <option value="TRAVEL">Viagem</option>
                      <option value="OTHER">Outros</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-olive-900">Preço (R$)</label>
                    <input
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="399,90"
                      className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-olive-900">Ordem (0,1,2...)</label>
                    <input
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-olive-900">Upload da imagem</label>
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
                          setImageUrl(url);
                          setMsg("Imagem enviada ✅");
                        } catch (err: any) {
                          setMsg(err?.message || "Erro.");
                        } finally {
                          setBusy(false);
                          e.currentTarget.value = "";
                        }
                      }}
                      className="mt-1 block w-full text-sm"
                    />
                  </div>
                </div>

                {imageUrl ? (
                  <div className="flex items-center gap-4 rounded-2xl border border-olive-200 bg-olive-50 p-3">
                    <Image
                      src={imageUrl}
                      alt="Preview"
                      width={120}
                      height={120}
                      className="h-20 w-20 object-contain"
                      style={{ filter: "drop-shadow(0 10px 14px rgba(20,30,20,.14))" }}
                    />
                    <p className="text-xs text-olive-700">Preview do “sticker”</p>
                  </div>
                ) : (
                  <p className="text-xs text-olive-700">Nenhuma imagem enviada ainda.</p>
                )}

                <div>
                  <label className="text-sm font-medium text-olive-900">Descrição</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                  />
                </div>

                <Button onClick={() => create(password)} disabled={busy}>
                  {busy ? "Aguarde..." : "Criar presente"}
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-olive-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-olive-950">Lista</h2>
              <p className="mt-1 text-sm text-olive-700">Edite preço, ordem e ativação.</p>

              {gifts.length ? (
                <div className="mt-5 space-y-3">
                  {gifts.map((g) => (
                    <div key={g.id} className="rounded-2xl border border-olive-200 p-4">
                      <div className="flex items-start gap-4">
                        <div className="rounded-2xl border border-olive-200 bg-olive-50 p-2">
                          <Image
                            src={g.imageUrl}
                            alt={g.title}
                            width={96}
                            height={96}
                            className="h-16 w-16 object-contain"
                            style={{ filter: "drop-shadow(0 10px 14px rgba(20,30,20,.14))" }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-olive-950">{g.title}</p>
                              <p className="text-xs text-olive-700">{categoryLabel[g.category]}</p>
                            </div>
                            <span className="rounded-full border border-olive-200 bg-white px-3 py-1 text-xs text-olive-900">
                              {brl(g.priceCents)}
                            </span>
                          </div>

                          <div className="mt-3 grid gap-3 sm:grid-cols-3">
                            <div>
                              <label className="text-xs font-medium text-olive-700">Preço (R$)</label>
                              <input
                                defaultValue={(g.priceCents / 100).toFixed(2).replace(".", ",")}
                                onBlur={(e) => update(password, g.id, { priceCents: centsFromBRL(e.target.value) })}
                                className="mt-1 w-full rounded-xl border border-olive-200 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-olive-200"
                              />
                            </div>

                            <div>
                              <label className="text-xs font-medium text-olive-700">Ordem</label>
                              <input
                                defaultValue={String(g.sortOrder)}
                                onBlur={(e) => update(password, g.id, { sortOrder: Number(e.target.value || 0) })}
                                className="mt-1 w-full rounded-xl border border-olive-200 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-olive-200"
                              />
                            </div>

                            <div>
                              <label className="text-xs font-medium text-olive-700">Ativo</label>
                              <div className="mt-1 flex gap-2">
                                <button
                                  className={`rounded-full px-3 py-2 text-xs border ${
                                    g.active ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
                                  }`}
                                  onClick={() => update(password, g.id, { active: true })}
                                  type="button"
                                >
                                  Sim
                                </button>
                                <button
                                  className={`rounded-full px-3 py-2 text-xs border ${
                                    !g.active ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
                                  }`}
                                  onClick={() => update(password, g.id, { active: false })}
                                  type="button"
                                >
                                  Não
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              className="rounded-xl border border-olive-200 bg-white px-3 py-2 text-xs text-olive-900 hover:bg-olive-50"
                              onClick={() => remove(password, g.id)}
                              type="button"
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm text-olive-700">Sem presentes (clique em Carregar).</p>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
