"use client";

import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { useMemo, useState } from "react";

export default function RsvpPage() {
  const [status, setStatus] = useState<"YES" | "NO">("YES");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const title = useMemo(() => (status === "YES" ? "Confirmar presença" : "Informar ausência"), [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setDone(false);

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      guestsCount: Number(fd.get("guestsCount") || 0),
      status,
      message: String(fd.get("message") || "").trim() || null
    };

    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setLoading(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j?.error || "Não foi possível enviar. Tente novamente.");
      return;
    }

    setDone(true);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <main className="min-h-screen bg-white">
      <Container>
        <section className="py-14">
          <SectionTitle title={title} subtitle="Preencha seus dados para ajudarmos na organização do evento." />

          <div className="mt-6 flex gap-2">
            <button
              className={`rounded-full px-4 py-2 text-sm border ${
                status === "YES" ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
              }`}
              onClick={() => setStatus("YES")}
              type="button"
            >
              Vou
            </button>
            <button
              className={`rounded-full px-4 py-2 text-sm border ${
                status === "NO" ? "bg-olive-800 text-white border-olive-800" : "bg-white text-olive-900 border-olive-200"
              }`}
              onClick={() => setStatus("NO")}
              type="button"
            >
              Não vou
            </button>
          </div>

          <form
            onSubmit={onSubmit}
            className="mt-8 max-w-xl space-y-4 rounded-3xl border border-olive-200 bg-white p-6 shadow-sm"
          >
            <div>
              <label className="text-sm font-medium text-olive-900">Nome</label>
              <input
                name="name"
                required
                className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-olive-900">WhatsApp/Telefone</label>
              <input
                name="phone"
                required
                placeholder="(xx) xxxxx-xxxx"
                className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
              />
            </div>

            {status === "YES" && (
              <div>
                <label className="text-sm font-medium text-olive-900">Acompanhantes (0 se for só você)</label>
                <input
                  name="guestsCount"
                  type="number"
                  min={0}
                  max={20}
                  defaultValue={0}
                  className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-olive-900">Mensagem (opcional)</label>
              <textarea
                name="message"
                rows={4}
                className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
            {done && <p className="text-sm text-olive-700">Enviado com sucesso ✅</p>}

            <Button type="submit" disabled={loading}>
              {loading ? "Enviando..." : "Enviar"}
            </Button>

            <div className="pt-2">
              <Button variant="ghost" href="/">
                Voltar ao convite
              </Button>
            </div>
          </form>
        </section>
      </Container>
    </main>
  );
}
