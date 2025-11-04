import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Streambe Solutions · Estado de Proyectos",
  description: "Landing de proyectos por cliente • Streambe Solutions"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b border-neutral-800 sticky top-0 backdrop-blur bg-neutral-900/60">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-wide">STREAMBE SOLUTIONS</Link>
            <nav className="text-sm text-neutral-300">
              <Link href="/" className="hover:text-white">Proyectos</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="max-w-6xl mx-auto px-6 py-8 text-neutral-400">
          © {new Date().getFullYear()} Streambe Solutions
        </footer>
      </body>
    </html>
  );
}
