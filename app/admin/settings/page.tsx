"use client";

import { AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { useEffect, useState } from "react";

type Settings = {
  coupleName: string;
  phrase: string;
  eventDate: string;
  eventTime: string;
  addressLine: string;
  cityStateZip: string;
  themeColor: string;
  mapUrl: string | null;
  rsvpEnabled: boolean;
  pixKey: string | null;
  pixCopyPaste: string | null;
};

export default function AdminSettings() {
  const [s, setS] = useState<Settings | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function load(password: string) {
    setMsg(null);
    const res = await fetch("/api/admin/settings", { headers: { authorization: `Bearer ${password}` } });
    if (!res.ok) throw new Error();
    const j = await res.json();
    setS(j.settings);
  }

  async function save(password: string) {
    if (!s) return;
    setMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", authorization: `Bearer ${password}` },
      body: JSON.stringify(s)
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setMsg(j?.error || "Erro ao salvar.");
      return;
    }
    setMsg("Salvo com sucesso ✅");
  }

  return (
    <AdminShell title="Evento">
      {(password) => (
        <div>
          <SectionTitle title="Configurações do evento" subtitle="Edite textos, data, local e PIX padrão do casal." />

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => load(password)}>Carregar</Button>
            <Button variant="ghost" onClick={() => save(password)} disabled={!s}>
              Salvar
            </Button>
          </div>

          {msg && <p className="mt-4 text-sm text-olive-700">{msg}</p>}

          {!s ? (
            <p className="mt-8 text-sm text-olive-700">Clique em “Carregar”.</p>
          ) : (
            <div className="mt-8 grid gap-4">
              <Card>
                <Label>Nome do casal</Label>
                <Input value={s.coupleName} onChange={(v) => setS({ ...s, coupleName: v })} />
              </Card>

              <Card>
                <Label>Frase</Label>
                <Textarea value={s.phrase} onChange={(v) => setS({ ...s, phrase: v })} rows={3} />
              </Card>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <Label>Data (ex: 13/04/2026)</Label>
                  <Input value={s.eventDate} onChange={(v) => setS({ ...s, eventDate: v })} />
                </Card>
                <Card>
                  <Label>Horário (ex: 09:00)</Label>
                  <Input value={s.eventTime} onChange={(v) => setS({ ...s, eventTime: v })} />
                </Card>
              </div>

              <Card>
                <Label>Endereço (linha 1)</Label>
                <Input value={s.addressLine} onChange={(v) => setS({ ...s, addressLine: v })} />
              </Card>

              <Card>
                <Label>Cidade/UF/CEP</Label>
                <Input value={s.cityStateZip} onChange={(v) => setS({ ...s, cityStateZip: v })} />
              </Card>

              <Card>
                <Label>Link do mapa (opcional)</Label>
                <Input value={s.mapUrl ?? ""} onChange={(v) => setS({ ...s, mapUrl: v || null })} />
              </Card>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <Label>Chave PIX padrão (opcional)</Label>
                  <Input value={s.pixKey ?? ""} onChange={(v) => setS({ ...s, pixKey: v || null })} />
                </Card>
                <Card>
                  <Label>PIX copia-e-cola (opcional)</Label>
                  <Input value={s.pixCopyPaste ?? ""} onChange={(v) => setS({ ...s, pixCopyPaste: v || null })} />
                </Card>
              </div>

              <Card>
                <Label>RSVP ativo?</Label>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    className={`rounded-full px-4 py-2 text-sm border ${
                      s.rsvpEnabled ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
                    }`}
                    onClick={() => setS({ ...s, rsvpEnabled: true })}
                  >
                    Sim
                  </button>
                  <button
                    type="button"
                    className={`rounded-full px-4 py-2 text-sm border ${
                      !s.rsvpEnabled ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
                    }`}
                    onClick={() => setS({ ...s, rsvpEnabled: false })}
                  >
                    Não
                  </button>
                </div>
              </Card>

              <div className="pt-2">
                <Button onClick={() => save(password)}>Salvar alterações</Button>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl border border-olive-200 bg-white p-6 shadow-sm">{children}</div>;
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium text-olive-900">{children}</label>;
}

function Input({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
    />
  );
}

function Textarea({ value, onChange, rows }: { value: string; onChange: (v: string) => void; rows: number }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
    />
  );
}
