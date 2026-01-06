"use client";

import React from "react";

export default function FloatingCTA() {

  return (
    <div className="fixed bottom-0 right-0 md:bottom-6 md:right-13 z-9999 group">
      {/* Efeito de pulso atrás do botão */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-20 group-hover:hidden"></span>
      
      {/* Efeito de pulso atrásdo botão */}
      <span className='absolute inline-flex h-full w-full animate-ping rounder-full bg-emerald-500 opacity-20 group-hover:hidden'></span>

      <button 
        onClick={() => window.open("/orcamento", "_blank")}
        className="relative flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 px-6 md:px-8 rounded-full shadow-[0_10px_40px_rgba(5,150,105,0.4)] transition-all duration-300 transform group-hover:scale-110 active:scale-95 border-2 border-white/20"
      >
        {/* Ícone ou Emoji */}
        <span className="text-xl md:text-2xl">💰</span>
        
        <div className="flex flex-col items-start leading-none">
          <span className="text-[10px] md:text-xs uppercase opacity-80 font-bold tracking-widest">
            Solicite um
          </span>
          <span className="text-sm md:text-lg uppercase tracking-tighter">
            Orçamento Grátis
          </span>
        </div>
      </button>
    </div>
  );
}
