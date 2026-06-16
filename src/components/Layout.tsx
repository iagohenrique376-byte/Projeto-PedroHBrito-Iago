import Link from "next/link";
import Cabecalho from "./Cabecalho";
import Rodape from "./Rodape";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <main className="min-h-screen w-full bg-slate-100 flex flex-col">

      {/* Cabeçalho */}
      <header className="flex h-16 w-full items-center justify-between bg-gradient-to-r from-blue-950 via-black to-blue-900 px-6 text-white shadow-lg shrink-0 border-b border-blue-900">

        <Cabecalho />

        <div className="rounded-lg bg-blue-900 px-4 py-1.5 text-xs font-semibold text-blue-200 border border-blue-700">
          Acessibilidade
        </div>

      </header>

      {/* Conteúdo */}
      <div className="grid min-h-[calc(100vh-4rem)] w-full grid-cols-[18rem_1fr] flex-1">

        {/* Sidebar */}
        <aside className="h-full bg-slate-950 border-r border-slate-800 shadow-xl">

          <div className="flex h-full flex-col p-5">

            {/* Título da Sidebar */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-white">
                Navegação
              </h2>

              <p className="text-sm text-slate-400">
                Projeto Gamers PcD
              </p>
            </div>

            {/* Menu */}
            <nav className="flex flex-col gap-3">

              <Link
                href="/"
                className="
                  rounded-lg
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-slate-200
                  transition
                  hover:bg-blue-900
                  hover:text-white
                "
              >
                🏠 Início
              </Link>

              <Link
                href="/#artigos"
                className="
                  rounded-lg
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-slate-200
                  transition
                  hover:bg-blue-900
                  hover:text-white
                "
              >
                📚 Artigos
              </Link>

              <Link
                href="/equipe"
                className="
                  rounded-lg
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-slate-200
                  transition
                  hover:bg-blue-900
                  hover:text-white
                "
              >
                👥 Equipe
              </Link>

            </nav>

            {/* Rodapé da Sidebar */}
            <div className="mt-auto rounded-xl bg-slate-900 border border-slate-800 p-4">
              <h3 className="font-semibold text-blue-400 mb-2">
                Tema do Projeto
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                Tecnologias assistivas e controles adaptados para inclusão de
                jogadores com deficiência no universo gamer.
              </p>
            </div>

          </div>

        </aside>

        {/* Área principal */}
        <section className="min-h-full w-full flex flex-col justify-between">

          <div className="w-full p-8">
            {children}
          </div>

          <Rodape />

        </section>

      </div>

    </main>
  );
}