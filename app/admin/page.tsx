"use client";

import { AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { useState } from "react";

type Rsvp = {
  id: string;
  name: string;
  phone: string;
  guestsCount: number;
  status: "YES" | "NO";
  message: string | null;
  createdAt: string;
};

export default function AdminDashboard() {
  const [rsvps, setRsvps] = useState<Rsvp[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load(password: string) {
    setError(null);
    const res = await fetch("/api/admin/rsvps", { headers: { authorization: `Bearer ${password}` } });
    if (!res.ok) {
      setError("Senha inválida ou acesso não autorizado.");
      return;
    }
    const j = await res.json();
    setRsvps(j.rsvps || []);
  }

  function totalPeopleYes() {
    return rsvps.filter((d) => d.status === "YES").reduce((acc, d) => acc + 1 + (d.guestsCount || 0), 0);
  }

  return (
    <AdminShell title="Dashboard">
      {(password) => (
        <div>
          <SectionTitle title="RSVP" subtitle="Carregue as confirmações e exporte para CSV." />

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => load(password)}>Carregar RSVP</Button>
            <Button
              variant="ghost"
              onClick={() => {
                fetch("/api/admin/rsvps/csv", { headers: { authorization: `Bearer ${password}` } })
                  .then(async (r) => {
                    if (!r.ok) throw new Error();
                    const blob = await r.blob();
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "rsvps.csv";
                    a.click();
                    URL.revokeObjectURL(url);
                  })
                  .catch(() => alert("Não foi possível baixar o CSV."));
              }}
            >
              Baixar CSV
            </Button>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          {rsvps.length > 0 && (
            <div className="mt-8">
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-olive-200 px-3 py-1">
                  Confirmados (pessoas): <b>{totalPeopleYes()}</b>
                </span>
                <span className="rounded-full border border-olive-200 px-3 py-1">
                  Registros: <b>{rsvps.length}</b>
                </span>
              </div>

              <div className="mt-6 overflow-x-auto rounded-3xl border border-olive-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-olive-50">
                    <tr>
                      <th className="p-3">Nome</th>
                      <th className="p-3">Telefone</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Acompanhantes</th>
                      <th className="p-3">Mensagem</th>
                      <th className="p-3">Data</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map((r) => (
                      <tr key={r.id} className="border-t border-olive-100">
                        <td className="p-3">{r.name}</td>
                        <td className="p-3">{r.phone}</td>
                        <td className="p-3">{r.status === "YES" ? "Vai" : "Não vai"}</td>
                        <td className="p-3">{r.guestsCount}</td>
                        <td className="p-3">{r.message || "-"}</td>
                        <td className="p-3">{new Date(r.createdAt).toLocaleString("pt-BR")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminShell>
  );
}
