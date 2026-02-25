import { prisma } from "@/lib/prisma";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import Image from "next/image";
import { Badge } from "@/components/Badge";
import { Divider } from "@/components/Divider";
import { MotionInView } from "@/components/MotionInView";
import { Countdown } from "@/components/Countdown";
import { Card, CardBody } from "@/components/Card";
import { Gallery } from "@/components/Gallery";
import { Faq } from "@/components/Faq";

function mapsLink(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export default async function HomePage() {
  const settings = await prisma.settings.findUnique({ where: { id: "singleton" } });

  const coupleName = settings?.coupleName ?? "Sandrielly & Amonael";
  const phrase = settings?.phrase ?? "O amor nos trouxe até aqui — e o melhor ainda está por vir.";
  const eventDate = settings?.eventDate ?? "13/04/2026";
  const eventTime = settings?.eventTime ?? "09:00";
  const addressLine = settings?.addressLine ?? "R. Camerino, 590 - Centro";
  const cityStateZip = settings?.cityStateZip ?? "Umbaúba - SE, 49260-000";
  const addressFull = `${addressLine}, ${cityStateZip}`;
  const mapUrl = settings?.mapUrl ?? mapsLink(addressFull);

  return (
    <main className="min-h-screen">
      <div className="relative overflow-hidden bg-gradient-to-b from-olive-50 via-white to-white">
        <div className="absolute inset-0 opacity-25">
          <div className="pointer-events-none absolute -top-44 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-olive-100 blur-3xl" />
        </div>

        <Container>
          {/* HERO */}
          <section className="relative grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
            <div>
              <p className="text-xs h-kicker text-olive-700">CONVITE DE CASAMENTO</p>

              <h1 className="mt-5 h-serif text-4xl sm:text-5xl">
                {coupleName}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-olive-800">{phrase}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Badge>{eventDate}</Badge>
                <Badge>{eventTime}</Badge>
                <Badge>Umbaúba – SE</Badge>
              </div>

              <p className="mt-4 text-sm text-olive-800">{addressFull}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/rsvp">Confirmar presença</Button>
                <Button variant="ghost" href={mapUrl || mapsLink(addressFull)}>Ver local no mapa</Button>
                <Button variant="ghost" href="/presentes">Sugestões de presente</Button>
              </div>

              <p className="mt-6 text-xs text-olive-700">
                * Todas as informações (textos, data, local, fotos, PIX e presentes) são editáveis no /admin.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-[30px] border border-olive-200 bg-white/90 p-3 shadow-[0_18px_40px_rgba(21,27,16,0.10)] backdrop-blur">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-gradient-to-b from-olive-100 to-white flex items-center justify-center">
                  {settings?.heroPhotoUrl ? (
                    <Image
                      src={settings.heroPhotoUrl}
                      alt="Foto do casal"
                      width={900}
                      height={1125}
                      className="h-full w-full object-cover"
                      priority
                    />
                  ) : (
                    <div className="text-center px-6">
                      <p className="text-sm font-medium text-olive-900">Foto do casal</p>
                      <p className="mt-1 text-xs text-olive-700">Adicione no admin (Fotos)</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-olive-100 blur-2xl opacity-70" />
            </div>
          </section>

          <Divider />

          {/* SEÇÕES PREMIUM */}
          <section className="pb-20 space-y-8">
            <MotionInView>
              <Countdown date={eventDate} time={eventTime} />
            </MotionInView>

            <MotionInView delay={0.05}>
              <Card>
                <CardBody>
                  <p className="text-xs h-kicker text-olive-600">CERIMÔNIA</p>
                  <h2 className="mt-2 h-serif text-2xl font-semibold text-olive-950">
                    Informações do evento
                  </h2>
                  <p className="mt-1 text-sm text-olive-700">
                    Para uma experiência tranquila, recomendamos chegar com antecedência.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <Info title="Data" value={eventDate} />
                    <Info title="Horário" value={eventTime} />
                    <Info title="Local" value={addressLine} />
                  </div>

                  <div className="mt-4">
                    <Info title="Cidade" value={cityStateZip} />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="/rsvp">Confirmar presença</Button>
                    <Button variant="ghost" href={mapUrl || mapsLink(addressFull)}>Abrir mapa</Button>
                  </div>
                </CardBody>
              </Card>
            </MotionInView>

            <MotionInView delay={0.08}>
              <Card>
                <CardBody>
                  <p className="text-xs h-kicker text-olive-600">TRAJE</p>
                  <h2 className="mt-2 h-serif text-2xl font-semibold text-olive-950">Dress code</h2>
                  <p className="mt-1 text-sm text-olive-700">
                    Esporte fino / social leve. Cores neutras e tons terrosos combinam com o tema verde oliva.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Badge>Esporte fino</Badge>
                    <Badge>Tons neutros</Badge>
                    <Badge>Tons terrosos</Badge>
                    <Badge>Verde oliva</Badge>
                  </div>
                </CardBody>
              </Card>
            </MotionInView>

            <MotionInView delay={0.10}>
              <Gallery urls={settings?.galleryUrls ?? []} />
            </MotionInView>

            <MotionInView delay={0.12}>
              <Faq />
            </MotionInView>

            <MotionInView delay={0.14}>
              <Card>
                <CardBody className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs h-kicker text-olive-600">PRESENTES</p>
                    <h2 className="mt-2 h-serif text-2xl font-semibold text-olive-950">
                      Sugestões de presente
                    </h2>
                    <p className="mt-1 text-sm text-olive-700">
                      Se desejar presentear, você pode reservar um item e finalizar via PIX.
                    </p>
                  </div>
                  <Button href="/presentes">Ver lista de presentes</Button>
                </CardBody>
              </Card>
            </MotionInView>

            <footer className="pt-4 text-center text-xs text-olive-600">
              Feito com carinho — {coupleName}.
            </footer>
          </section>
        </Container>
      </div>
    </main>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-olive-200 bg-white p-4">
      <p className="text-[10px] h-kicker text-olive-600">{title}</p>
      <p className="mt-2 text-sm font-semibold text-olive-950">{value}</p>
    </div>
  );
}
