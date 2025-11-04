import Link from "next/link";
import { clients } from "@/data/clients";

export default function Home() {
  return (
    <div className="space-y-10">
      <header className="mb-2">
        <h1 className="text-3xl font-semibold">Proyectos por cliente</h1>
        <p className="text-neutral-300">Landing de estatus y respaldo legal por cliente.</p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        {clients.map(c => (
          <Link key={c.slug} href={`/clients/${c.slug}`} className="card hover:border-neutral-700 transition">
            <div className="text-sm text-neutral-400">Cliente</div>
            <h2 className="text-xl font-semibold">{c.name}</h2>
            <div className="mt-3 text-sm text-neutral-300">{c.project}</div>
            <div className="mt-4">
              <span className="badge">Fases: {c.phases.length}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
