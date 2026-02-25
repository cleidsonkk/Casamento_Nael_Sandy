"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardBody } from "@/components/Card";

function parseDate(dateStr: string, timeStr: string) {
  // dateStr: dd/mm/yyyy
  const [dd, mm, yyyy] = dateStr.split("/").map((x) => Number(x));
  const [hh, min] = timeStr.split(":").map((x) => Number(x));
  if (!dd || !mm || !yyyy) return null;
  return new Date(yyyy, mm - 1, dd, hh || 0, min || 0, 0, 0);
}

function diffParts(target: Date) {
  const now = new Date();
  const ms = target.getTime() - now.getTime();
  const clamped = Math.max(0, ms);

  const totalSeconds = Math.floor(clamped / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { ms, days, hours, minutes, seconds };
}

export function Countdown({ date, time }: { date: string; time: string }) {
  const target = useMemo(() => parseDate(date, time), [date, time]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  if (!target) return null;

  const d = diffParts(target);
  const done = d.ms <= 0;

  return (
    <Card>
      <CardBody className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs h-kicker text-olive-600">CONTAGEM REGRESSIVA</p>
          <p className="mt-2 h-serif text-xl font-semibold text-olive-950">
            {done ? "É hoje! 💍" : "Falta pouco para o grande dia"}
          </p>
          <p className="mt-1 text-sm text-olive-700">
            {done ? "Nos vemos na celebração!" : "Acompanhe o tempo restante até a cerimônia."}
          </p>
        </div>

        <div className="flex gap-2">
          <Box label="Dias" value={d.days} />
          <Box label="Horas" value={d.hours} />
          <Box label="Min" value={d.minutes} />
          <Box label="Seg" value={d.seconds} />
        </div>
      </CardBody>
    </Card>
  );
}

function Box({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-[72px] rounded-2xl border border-olive-200 bg-white px-3 py-3 text-center">
      <div className="text-lg font-semibold text-olive-950 tabular-nums">{String(value).padStart(2, "0")}</div>
      <div className="text-[10px] tracking-[0.25em] text-olive-600">{label}</div>
    </div>
  );
}
