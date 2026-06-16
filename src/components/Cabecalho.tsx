import React from 'react';

export default function Cabecalho() {
  return (
    <header className="bg-slate-950 p-4 border-b border-slate-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-cyan-400 tracking-wider">
          Gamer <span className="text-white">PcD</span>
        </h1>
        <span className="text-xs text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
          Tecnologia Assistiva
        </span>
      </div>
    </header>
  );
}