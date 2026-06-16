import Link from 'next/link'; // <--- ADICIONE ESTA LINHA AQUI

export default function Sidebar() {
  return (
    <nav className="flex flex-col gap-2 text-black">
      <Link href="/" className="rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">
        Home
      </Link>
      <Link href="/artigos" className="rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">
        Artigos (Tecnologias)
      </Link>
      <Link href="/equipe" className="rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">
        Equipe
      </Link>
    </nav>
  );
}