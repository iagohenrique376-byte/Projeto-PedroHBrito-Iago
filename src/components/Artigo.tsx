import Link from "next/link";
import Image from "next/image";

interface ArtigoProps {
  id: number;
  titulo: string;
  resumo: string;
  imagem?: string;
}

export default function Artigo({
  id,
  titulo,
  resumo,
  imagem,
}: ArtigoProps) {
  return (
    <article className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">

      <div>
        <div className="w-8 h-1 bg-teal-500 mb-4 rounded transition-all group-hover:w-16" />

        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {titulo}
        </h3>

        {imagem && (
          <Image
            src={imagem}
            alt={titulo}
            width={600}
            height={400}
            className="w-full h-auto rounded-lg mb-4"
          />
        )}

        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {resumo}
        </p>
      </div>

      <Link
        href={`/artigos/${id}`}
        className="
          self-start px-4 py-2 
          bg-teal-600 text-white 
          text-xs font-semibold 
          rounded-lg 
          hover:bg-teal-700 
          transition-colors 
          shadow-sm
        "
      >
        Ler artigo →
      </Link>

    </article>
  );
}