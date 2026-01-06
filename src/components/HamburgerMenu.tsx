"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "Serviços", href: "/servicos" },
  { name: "Sobre", href: "/sobre" },
  { name: "Depoimentos", href: "/depoimentos" },
  { name: "Contato", href: "/contato" },
];

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Não renderiza o menu se estiver na Home
  if (pathname === "/") return null;

  return (
    <div className="fixed top-6 right-10 z-[100] pointer-events-auto">
      {/* Botão Hambúrguer com textura do BG */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-xl border-2 border-emerald-900/20 shadow-xl flex flex-col items-center justify-center gap-1.5 transition-all hover:bg-white/50 group"
      >
        <div className={`w-8 h-1 bg-emerald-950 rounded-full transition-all ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></div>
        <div className={`w-8 h-1 bg-emerald-950 rounded-full transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-8 h-1 bg-emerald-950 rounded-full transition-all ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></div>
      </button>

      {/* Menu Overlay */}
      {isOpen && (
        <div className="absolute top-20 right-0 w-64 bg-white/80 backdrop-blur-2xl rounded-[30px] border-2 border-emerald-900/10 shadow-2xl p-6 animate-in slide-in-from-top-5 duration-300">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-black uppercase tracking-widest p-3 rounded-xl transition-all ${
                  pathname === link.href 
                  ? "bg-emerald-900 text-white" 
                  : "text-emerald-950 hover:bg-emerald-900/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
