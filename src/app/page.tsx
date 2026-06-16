// src/app/page.tsx

import React from "react";
import ContainerPrincipal from "@/components/ContainerPrincipal";
import Artigo from "@/components/Artigo";
import { artigos } from "@/components/artigosData";

export default function Page() {
  return (
    <ContainerPrincipal>

      <div className="lg:col-span-3">

        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-950 via-black to-blue-900 text-white rounded-2xl p-10 shadow-xl mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Gamers PcD e Controles Adaptados
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed">
              A tecnologia está transformando a forma como pessoas com
              deficiência participam do universo dos games. Conheça recursos,
              dispositivos e soluções que promovem inclusão digital e
              acessibilidade para milhões de jogadores.
            </p>

            <a
              href="#artigos"
              className="inline-block mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-semibold"
            >
              Explorar Artigos
            </a>
          </div>
        </section>

        {/* INTRODUÇÃO */}
        <section className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            O que são Tecnologias Assistivas para Games?
          </h2>

          <p className="text-slate-700 leading-8">
            Tecnologias assistivas são recursos desenvolvidos para permitir que
            pessoas com deficiência possam utilizar equipamentos digitais de
            forma mais independente. No universo gamer, essas soluções incluem
            controles adaptados, softwares de leitura de tela, comandos por voz
            e sistemas de rastreamento ocular.
          </p>

          <p className="text-slate-700 leading-8 mt-4">
            O objetivo principal é reduzir barreiras e garantir que todos
            possam desfrutar dos jogos eletrônicos, independentemente de suas
            limitações físicas, motoras ou sensoriais.
          </p>
        </section>

        {/* CARDS DE DESTAQUE */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
            Recursos de Acessibilidade
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-950 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                🎮 Controles Adaptados
              </h3>
              <p className="text-slate-300">
                Permitem personalizar botões e conexões para atender diferentes
                necessidades motoras.
              </p>
            </div>

            <div className="bg-black text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                👁️ Rastreamento Ocular
              </h3>
              <p className="text-slate-300">
                Possibilita controlar menus e ações do jogo utilizando apenas o
                movimento dos olhos.
              </p>
            </div>

            <div className="bg-blue-800 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                🎙️ Comandos por Voz
              </h3>
              <p className="text-slate-300">
                Auxiliam jogadores com mobilidade reduzida a interagir com os
                jogos usando fala.
              </p>
            </div>
          </div>
        </section>

        {/* IMPACTO */}
        <section className="bg-slate-900 text-white rounded-2xl p-10 mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Por que isso é importante?
          </h2>

          <p className="text-slate-300 leading-8 text-center max-w-4xl mx-auto">
            A acessibilidade nos games vai além do entretenimento. Ela promove
            inclusão social, desenvolvimento cognitivo, interação entre
            comunidades e igualdade de oportunidades para jogadores com
            deficiência. Empresas do setor têm investido cada vez mais em
            recursos que tornam os jogos acessíveis para todos.
          </p>
        </section>

        {/* ARTIGOS */}
        <section id="artigos" className="pt-8">
          <header className="mb-8 text-center">
            <h2 className="text-4xl font-bold text-blue-900 mb-3">
              Artigos Relacionados
            </h2>

            <p className="text-slate-600 max-w-3xl mx-auto">
              Explore conteúdos sobre acessibilidade, tecnologias assistivas e
              iniciativas que estão tornando o universo gamer mais inclusivo.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 justify-items-center">
        {artigos.map((artigo) => (
  <Artigo
    key={artigo.id}
    id={artigo.id}
    titulo={artigo.titulo}
    resumo={artigo.resumo}
    imagem={artigo.imagem}
  />
))}
          </div>
        </section>

      </div>

    </ContainerPrincipal>
  );
}