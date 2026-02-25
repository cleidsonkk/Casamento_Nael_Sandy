export function brl(cents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

export function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}
