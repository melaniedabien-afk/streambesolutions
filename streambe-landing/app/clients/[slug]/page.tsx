import { clients } from "@/data/clients";
import PhaseTable from "@/components/PhaseTable";
import LegalCard from "@/components/LegalCard";
import Link from "next/link";

export default function ClientPage({ params }: { params: { slug: string } }) {
  const client = clients.find(c => c.slug === params.slug);
  if (!client) return <div className="card">Cliente no encontrado.</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-neutral-400">Cliente</div>
          <h1 className="text-3xl font-semibold">{client.name}</h1>
          <p className="text-neutral-300">{client.project}</p>
        </div>
        <Link href="/" className="text-sm text-neutral-400 hover:text-white">← Volver</Link>
      </div>

      {client.notes && <p className="card text-neutral-300">{client.notes}</p>}

      <section className="card">
        <h3 className="text-lg font-semibold mb-4">Fases y alcance</h3>
        <PhaseTable phases={client.phases} />
      </section>

      <LegalCard clientName={client.name} />
    </div>
  );
}
