"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/Button";

export function PixModal({
  open,
  onClose,
  title,
  pixText
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  pixText: string;
}) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    (async () => {
      const url = await QRCode.toDataURL(pixText, { margin: 1, scale: 8 });
      setDataUrl(url);
    })();
  }, [open, pixText]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button className="absolute inset-0 bg-black/40" onClick={onClose} aria-label="Fechar" />
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-olive-950">{title}</h3>
            <p className="mt-1 text-sm text-olive-700">Escaneie o QR Code ou copie o PIX.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-olive-200 px-3 py-2 text-sm text-olive-900 hover:bg-olive-50"
          >
            Fechar
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center">
          <div className="rounded-2xl border border-olive-200 bg-white p-3">
            {dataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={dataUrl} alt="QR Code PIX" className="w-full rounded-xl" />
            ) : (
              <div className="h-48 animate-pulse rounded-xl bg-olive-50" />
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-olive-700">PIX (copia e cola / chave)</p>
            <div className="mt-2 rounded-2xl border border-olive-200 bg-olive-50 p-3 text-xs text-olive-900 break-all">
              {pixText}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                onClick={async () => {
                  await navigator.clipboard.writeText(pixText);
                  alert("PIX copiado ✅");
                }}
              >
                Copiar PIX
              </Button>
              <Button variant="ghost" onClick={onClose}>
                OK
              </Button>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-olive-700">* Se você reservou este presente, finalize o PIX antes do prazo.</p>
      </div>
    </div>
  );
}
