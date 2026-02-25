"use client";

import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { PixModal } from "@/components/PixModal";
import { SectionTitle } from "@/components/SectionTitle";
import { brl } from "@/lib/format";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/Badge";
import { Card, CardBody } from "@/components/Card";

type Gift = {
  id: string;
  title: string;
  category: "HOME" | "KITCHEN" | "HONEYMOON" | "TRAVEL" | "OTHER";
  description: string | null;
  imageUrl: string;
  priceCents: number;
  pixKey: string | null;
  pixCopyPaste: string | null;
  link: string | null;
  reservedByName: string | null;
  reserveExpiresAt: string | null;
};

function isReserved(g: Gift) {
  if (!g.reserveExpiresAt) return false;
  return new Date(g.reserveExpiresAt).getTime() > Date.now();
}

function remainingText(expires: string | null) {
  if (!expires) return null;
  const ms = new Date(expires).getTime() - Date.now();
  if (ms <= 0) return null;
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const categoryLabel: Record<Gift["category"], string> = {
  HOME: "Casa",
  KITCHEN: "Cozinha",
  HONEYMOON: "Lua de mel",
  TRAVEL: "Viagem",
  OTHER: "Outros"
};

type Sort = "order" | "priceAsc" | "priceDesc";

export default function GiftsPage() {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [defaultPixKey, setDefaultPixKey] = useState<string | null>(null);
  const [defaultPixCopyPaste, setDefaultPixCopyPaste] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [pixOpen, setPixOpen] = useState(false);
  const [pixTitle, setPixTitle] = useState("");
  const [pixText, setPixText] = useState("");

  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveGift, setReserveGift] = useState<Gift | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [filter, setFilter] = useState<Gift["category"] | "ALL">("ALL");
  const [sort, setSort] = useState<Sort>("order");

  async function reload() {
    const j = await fetch("/api/gifts").then((r) => r.json());
    setGifts(j.gifts || []);
    setDefaultPixKey(j.defaultPixKey ?? null);
    setDefaultPixCopyPaste(j.defaultPixCopyPaste ?? null);
  }

  useEffect(() => {
    reload().finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const t = setInterval(() => reload(), 15000);
    return () => clearInterval(t);
  }, []);

  const visible = useMemo(() => {
    let arr = gifts.slice();
    if (filter !== "ALL") arr = arr.filter((g) => g.category === filter);

    if (sort === "priceAsc") arr.sort((a, b) => a.priceCents - b.priceCents);
    if (sort === "priceDesc") arr.sort((a, b) => b.priceCents - a.priceCents);

    return arr;
  }, [gifts, filter, sort]);

  async function reserve() {
    if (!reserveGift) return;
    if (!name.trim() || !phone.trim()) {
      alert("Preencha nome e telefone.");
      return;
    }

    const res = await fetch("/api/gifts/reserve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ giftId: reserveGift.id, name: name.trim(), phone: phone.trim() })
    });

    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      alert(j?.error || "Não foi possível reservar.");
      return;
    }

    await reload();
    setReserveOpen(false);

    const pix = reserveGift.pixCopyPaste || reserveGift.pixKey || defaultPixCopyPaste || defaultPixKey || "";
    if (pix) {
      setPixTitle(reserveGift.title);
      setPixText(pix);
      setPixOpen(true);
    } else if (reserveGift.link) {
      window.open(reserveGift.link, "_blank");
    } else {
      alert("PIX não configurado. Peça ao admin para adicionar o PIX no Evento (admin).");
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Container>
        <section className="py-14">
          <SectionTitle
            title="Sugestões de presente"
            subtitle="Sua presença é o mais importante. Se desejar presentear, reserve um item e finalize via PIX."
          />

          <Card className="mt-8">
            <CardBody className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <FilterChip active={filter === "ALL"} onClick={() => setFilter("ALL")}>Todos</FilterChip>
                {(["KITCHEN","HOME","HONEYMOON","TRAVEL","OTHER"] as const).map((c) => (
                  <FilterChip key={c} active={filter === c} onClick={() => setFilter(c)}>
                    {categoryLabel[c]}
                  </FilterChip>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-olive-700">Ordenar:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="rounded-2xl border border-olive-200 bg-white px-3 py-2 text-xs text-olive-900 outline-none focus:ring-2 focus:ring-olive-200"
                >
                  <option value="order">Padrão</option>
                  <option value="priceAsc">Menor preço</option>
                  <option value="priceDesc">Maior preço</option>
                </select>
              </div>
            </CardBody>
          </Card>

          {loading ? (
            <p className="mt-8 text-sm text-olive-700">Carregando...</p>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((g) => {
                const reserved = isReserved(g);
                const timer = remainingText(g.reserveExpiresAt);

                return (
                  <Card key={g.id}>
                    <CardBody>
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 rounded-2xl border border-olive-200 bg-olive-50 p-3">
                          <Image
                            src={g.imageUrl}
                            alt={g.title}
                            width={160}
                            height={160}
                            className="h-24 w-24 object-contain"
                            style={{ filter: "drop-shadow(0 10px 14px rgba(20,30,20,.14))" }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="truncate text-base font-semibold text-olive-950">{g.title}</h3>
                              <p className="mt-1 text-xs text-olive-700">{categoryLabel[g.category]}</p>
                            </div>
                            <Badge variant="solid">{brl(g.priceCents)}</Badge>
                          </div>

                          {g.description ? <p className="mt-2 text-sm text-olive-700">{g.description}</p> : null}

                          <div className="mt-3 flex items-center gap-2">
                            {reserved ? <Badge>Reservado</Badge> : <Badge>Disponível</Badge>}
                            {reserved && timer ? <span className="text-xs text-olive-700">restante {timer}</span> : null}
                          </div>

                          <div className="mt-5 flex flex-wrap gap-3">
                            <Button
                              onClick={() => {
                                if (reserved) return;
                                setReserveGift(g);
                                setReserveOpen(true);
                              }}
                              disabled={reserved}
                            >
                              {reserved ? "Indisponível" : "Reservar e presentear"}
                            </Button>
                            <Button variant="ghost" href="/">Voltar</Button>
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </Container>

      {/* modal reservar */}
      {reserveOpen && reserveGift && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button className="absolute inset-0 bg-black/40" onClick={() => setReserveOpen(false)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.30em] text-olive-600">RESERVA</p>
                <h3 className="mt-2 h-serif text-xl font-semibold text-olive-950">
                  {reserveGift.title}
                </h3>
                <p className="mt-1 text-sm text-olive-700">Reserva por 2 horas para finalizar o PIX.</p>
              </div>
              <button
                onClick={() => setReserveOpen(false)}
                className="rounded-xl border border-olive-200 px-3 py-2 text-sm text-olive-900 hover:bg-olive-50"
              >
                Fechar
              </button>
            </div>

            <div className="mt-5 grid gap-4">
              <div>
                <label className="text-sm font-medium text-olive-900">Seu nome</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-olive-900">WhatsApp/Telefone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(xx) xxxxx-xxxx"
                  className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <div className="mt-1 flex flex-wrap gap-3">
                <Button onClick={reserve}>Confirmar reserva</Button>
                <Button variant="ghost" onClick={() => setReserveOpen(false)}>Cancelar</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <PixModal open={pixOpen} onClose={() => setPixOpen(false)} title={pixTitle} pixText={pixText} />
    </main>
  );
}

function FilterChip({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "rounded-full border border-olive-800 bg-olive-800 px-4 py-2 text-xs font-medium text-white"
          : "rounded-full border border-olive-200 bg-white px-4 py-2 text-xs font-medium text-olive-900 hover:bg-olive-50"
      }
    >
      {children}
    </button>
  );
}
