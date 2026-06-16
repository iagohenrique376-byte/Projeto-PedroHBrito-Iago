// src/components/Equipe.tsx

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Equipe() {
  return (
    <section className="bg-gradient-to-br from-blue-950 via-slate-900 to-black rounded-2xl p-6 shadow-xl border border-blue-900">
      <h3 className="text-2xl font-bold text-white mb-2">
        Equipe do Projeto
      </h3>

      <p className="text-slate-300 text-sm mb-6">
        Integrantes responsáveis pelo desenvolvimento, pesquisa e documentação
        do projeto sobre acessibilidade para gamers PcD.
      </p>

      <div className="space-y-5">

        {/* Integrante 1 */}
        <article className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 hover:border-blue-500 transition">
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">

            <Image
              src="/equipe/iago.png"
              alt="Iago Henrique Gomes Florêncio"
              width={120}
              height={120}
              className="rounded-full border-2 border-blue-500 object-cover"
            />

            <div>
              <h4 className="font-bold text-blue-400 text-lg">
                Iago Henrique Gomes Florêncio
              </h4>

              <Link
                href="https://github.com/iagohenrique376-byte"
                target="_blank"
                className="text-sm text-cyan-400 hover:text-cyan-300 underline"
              >
                GitHub
              </Link>

              <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                Responsável pelo desenvolvimento da aplicação utilizando
                Next.js e Tailwind CSS, criação da interface responsiva,
                estruturação dos componentes e integração das páginas do
                projeto.
              </p>
            </div>

          </div>
        </article>

        {/* Integrante 2 */}
        <article className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 hover:border-blue-500 transition">
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">

            <Image
              src="/equipe/pedro.jpg"
              alt="Pedro Henrique de Medeiros Brito"
              width={120}
              height={120}
              className="rounded-full border-2 border-blue-500 object-cover"
            />

            <div>
              <h4 className="font-bold text-blue-400 text-lg">
                Pedro Henrique de Medeiros Brito
              </h4>

              <Link
                href="https://github.com/phenriquebrito77-sudo"
                target="_blank"
                className="text-sm text-cyan-400 hover:text-cyan-300 underline"
              >
                GitHub
              </Link>

              <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                Responsável pela pesquisa sobre acessibilidade digital,
                levantamento de informações sobre tecnologias assistivas,
                organização dos conteúdos e apoio na documentação do projeto.
              </p>
            </div>

          </div>
        </article>

      </div>
    </section>
  );
}