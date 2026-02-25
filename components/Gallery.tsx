import Image from "next/image";
import { Card, CardBody } from "@/components/Card";

export function Gallery({ urls }: { urls: string[] }) {
  if (!urls?.length) return null;
  return (
    <Card>
      <CardBody>
        <p className="text-xs h-kicker text-olive-600">GALERIA</p>
        <h2 className="mt-2 h-serif text-2xl font-semibold text-olive-950">Momentos</h2>
        <p className="mt-1 text-sm text-olive-700">Alguns registros especiais do casal.</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {urls.map((u) => (
            <div key={u} className="overflow-hidden rounded-2xl border border-olive-200 bg-olive-50">
              <div className="aspect-square">
                <Image src={u} alt="Foto" width={700} height={700} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
