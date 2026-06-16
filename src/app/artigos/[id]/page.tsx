
// app/artigos/[id]/page.tsx

import React from "react";
import Link from "next/link";
import { artigos } from "@/components/artigosData";

// Definição correta do tipo para o Next.js (assíncrono)
interface PaginaProps {
  params: Promise<{
    id: string;
  }>;
}

// Textos completos dos artigos
const textdosArtigos: Record<string, string> = {
  "1": `O Xbox Adaptive Controller foi desenvolvido para ampliar a acessibilidade nos videogames. Seu design permite a conexão de diversos dispositivos externos, como botões, joysticks e interruptores adaptados, possibilitando que jogadores com diferentes limitações motoras personalizem totalmente sua forma de jogar.

Essa flexibilidade torna a experiência mais inclusiva, permitindo que cada usuário utilize os recursos que melhor atendam às suas necessidades. A tecnologia demonstra como o design acessível pode reduzir barreiras e ampliar a participação de pessoas com deficiência no universo gamer.

Além disso, o controle pode ser integrado a diversos acessórios de acessibilidade já existentes no mercado, oferecendo uma solução altamente adaptável. Dessa forma, mais pessoas conseguem participar de jogos competitivos e recreativos com maior autonomia.`,

  "2": `Os mouses oculares utilizam tecnologias de rastreamento dos movimentos dos olhos para controlar ações em computadores e jogos digitais. Sensores especializados identificam para onde o usuário está olhando e convertem esses movimentos em comandos.

Para muitos jogadores com mobilidade reduzida, essa tecnologia representa uma importante alternativa aos dispositivos tradicionais. Além de ampliar a acessibilidade, os sistemas de eye tracking continuam evoluindo e oferecendo maior precisão e conforto durante as partidas.

Em alguns casos, o rastreamento ocular pode ser combinado com outros dispositivos assistivos, permitindo que jogadores executem comandos complexos sem a necessidade de utilizar um mouse ou teclado convencional.`,

  "3": `A acessibilidade nos jogos eletrônicos vem ganhando destaque graças ao desenvolvimento de controles adaptados, softwares assistivos e opções de personalização presentes nos próprios jogos. Essas soluções permitem que jogadores com deficiência participem de experiências antes consideradas inacessíveis.

Além de promover inclusão, essas tecnologias contribuem para a diversidade da comunidade gamer, mostrando que entretenimento e competição podem ser aproveitados por pessoas com diferentes habilidades.

O avanço da acessibilidade beneficia não apenas os jogadores PcD, mas toda a indústria de games. Recursos como legendas avançadas, remapeamento de controles, assistentes visuais e opções de dificuldade personalizadas tornam os jogos mais acessíveis para um público cada vez maior.`
};

export default async function PaginaDetalheArtigo({
  params,
}: PaginaProps) {
  // Aguarda o params ser resolvido
  const { id } = await params;

  // Busca os dados básicos (título e resumo)
  const dadosBasicos = artigos.find(
    (a) => a.id === parseInt(id, 10)
  );

  // Busca o texto longo correspondente
  const corpoDoTexto = textdosArtigos[id];

  // Caso não encontre o artigo
  if (!dadosBasicos || !corpoDoTexto) {
    return (
      <main className="flex-1 max-w-xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Artigo não encontrado
        </h2>

        <Link
          href="/"
          className="text-teal-600 hover:underline block mt-4"
        >
          ← Voltar para a página inicial
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-3xl mx-auto px-4 py-12 w-full">
      <article className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
        <header>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block mb-1">
            Artigos Completos — Tema 5
          </span>

          <h2 className="text-2xl md:text-3xl font-black text-slate-900">
            {dadosBasicos.titulo}
          </h2>
        </header>

        <hr className="border-slate-100" />

        <div className="text-slate-700 text-sm md:text-base leading-relaxed whitespace-pre-line">
          {corpoDoTexto}
        </div>

        <hr className="border-slate-100" />

        <div className="flex justify-end">
          <Link
            href="/"
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold transition-all shadow-sm"
          >
            ← Voltar para a Home
          </Link>
        </div>
      </article>
    </main>
  );
}