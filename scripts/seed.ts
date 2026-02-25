import { prisma } from "../lib/prisma";

const brl = (v: number) => Math.round(v * 100);

async function main() {
  // Settings
  await prisma.settings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      coupleName: "Sandrielly & Amonael",
      phrase: "O amor nos trouxe até aqui — e o melhor ainda está por vir.",
      eventDate: "13/04/2026",
      eventTime: "09:00",
      addressLine: "R. Camerino, 590 - Centro",
      cityStateZip: "Umbaúba - SE, 49260-000",
      themeColor: "olive",
      heroPhotoUrl: null,
      galleryUrls: [],
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent("R. Camerino, 590 - Centro, Umbaúba - SE, 49260-000"),
      pixKey: null,
      pixCopyPaste: null
    }
  });

  // Presets (imagens você adiciona no admin — são obrigatórias, então começamos sem presets)
  // Dica: use /admin/gifts para criar e subir imagens no estilo “kit digital”.
  console.log("✅ Settings criados/confirmados. Agora cadastre presentes no /admin/gifts (imagem obrigatória).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
