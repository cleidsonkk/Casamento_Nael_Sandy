"use client";

import { useState } from "react";
import { Card, CardBody } from "@/components/Card";
import { clsx } from "clsx";

const DEFAULT_FAQ = [
  {
    q: "Que horas devo chegar?",
    a: "Sugerimos chegar com pelo menos 20 minutos de antecedência para acomodação e início pontual da cerimônia."
  },
  {
    q: "Posso levar acompanhantes?",
    a: "Informe a quantidade de acompanhantes ao confirmar presença (RSVP), para ajudarmos na organização."
  },
  {
    q: "Como funcionam as sugestões de presente?",
    a: "Você pode escolher um item na lista de presentes, reservar e finalizar via PIX. Sua presença é o mais importante."
  }
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Card>
      <CardBody>
        <p className="text-xs h-kicker text-olive-600">DÚVIDAS</p>
        <h2 className="mt-2 h-serif text-2xl font-semibold text-olive-950">FAQ</h2>
        <p className="mt-1 text-sm text-olive-700">Algumas respostas rápidas para ajudar você.</p>

        <div className="mt-6 space-y-2">
          {DEFAULT_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <button
                key={item.q}
                className={clsx(
                  "w-full rounded-2xl border border-olive-200 bg-white p-4 text-left transition hover:bg-olive-50",
                  isOpen && "bg-olive-50"
                )}
                onClick={() => setOpen(isOpen ? null : i)}
                type="button"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-olive-950">{item.q}</p>
                  <span className="text-olive-700">{isOpen ? "–" : "+"}</span>
                </div>
                {isOpen ? <p className="mt-2 text-sm text-olive-700">{item.a}</p> : null}
              </button>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
