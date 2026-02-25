"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

export function AdminShell({
  title,
  children
}: {
  title: string;
  children: (password: string, setPassword: (v: string) => void) => React.ReactNode;
}) {
  const [password, setPassword] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("admin_password") || "";
    setPassword(saved);
  }, []);

  function setAndSave(v: string) {
    setPassword(v);
    localStorage.setItem("admin_password", v);
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 border-b border-olive-100 bg-white/75 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs tracking-[0.25em] text-olive-700">ADMIN</p>
            <h1 className="text-lg font-semibold text-olive-950">{title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Nav href="/admin">Dashboard</Nav>
            <Nav href="/admin/settings">Evento</Nav>
            <Nav href="/admin/media">Fotos</Nav>
            <Nav href="/admin/gifts">Presentes</Nav>
            <Nav href="/">Ver site</Nav>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-md rounded-3xl border border-olive-200 bg-white p-5 shadow-sm">
          <label className="text-sm font-medium text-olive-900">Senha do admin</label>
          <input
            value={password}
            onChange={(e) => setAndSave(e.target.value)}
            type="password"
            className="mt-1 w-full rounded-2xl border border-olive-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-olive-200"
            placeholder="Digite a senha (ADMIN_PASSWORD)"
          />
          <p className="mt-2 text-xs text-olive-700">A senha fica salva apenas no seu navegador.</p>
        </div>

        {children(password, setAndSave)}
      </div>
    </main>
  );
}

function Nav({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      className={clsx(
        "rounded-xl border border-olive-200 bg-white px-3 py-2 text-xs font-medium text-olive-900 hover:bg-olive-50"
      )}
      href={href}
    >
      {children}
    </Link>
  );
}
