import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.2em] u-muted">404</p>
      <h1 className="mt-2 text-xl font-light u-text">Página não encontrada</h1>
      <Link href="/" className="u-footlink mt-8 inline-block text-sm">
        Voltar
      </Link>
    </div>
  );
}
