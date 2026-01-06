"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  // O "as const" é a chave para remover os erros de tipagem no ease
  const baseEase = [0.22, 1, 0.36, 1] as const;
  const baseDuration = 1.2;

  return (
    <main className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* BLOCO CENTRAL: LOGO E IDENTIDADE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -15, 0] 
          }}
          transition={{
            duration: baseDuration,
            ease: baseEase,
            y: { 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
          className="flex flex-col items-center gap-4 md:gap-8 p-6"
        >
          {/* TÍTULO PRINCIPAL - BRASUX */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: baseDuration, ease: baseEase, delay: 0.2 }}
            className="flex items-baseline"
          >
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter flex items-center">
              <span className="text-emerald-950">Bras</span>
              <span className="bg-linear-to-br from-emerald-400 to-emerald-800 bg-clip-text text-transparent italic">UX</span>
            </h1>
          </motion.div>
          
          {/* LOGO CENTRAL COM BRILHO INTERNO */}
          <motion.div 
            whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
            className="relative w-48 h-48 md:w-72 md:h-72"
          >
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full animate-pulse" />
            <Image 
              src="/logo-brasux.svg" 
              alt="Logo BrasUX"
              fill
              className="object-contain relative z-10"
              style={{ filter: "drop-shadow(0 20px 30px rgba(6,78,59,0.3))" }}
              priority
            />
          </motion.div>
          
          {/* SUBTÍTULO REFINADO */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-xl md:text-3xl font-bold text-emerald-900 tracking-[0.6em] uppercase text-center">
              Soluções Tecnológicas
            </h2>
            <div className="w-full h-0.5 bg-linear-to-r from-transparent via-emerald-600 to-transparent mt-2" />
          </motion.div>

          {/* SLOGAN COM EFEITO DE REVELAÇÃO */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 1, duration: 2 }}
            className="max-w-xl text-center text-sm md:text-lg text-emerald-950 font-medium italic tracking-widest"
          >
            Tecnologia em harmonia com o seu negócio
          </motion.p>
        </motion.div>

        {/* --- SISTEMA DE NAVEGAÇÃO RADIAL --- */}
        <nav className="fixed inset-0 pointer-events-none">
          
          {/* NORTE - SOBRE */}
          <Link href="/sobre" className="absolute top-33 md:top-16 left-1/2 -translate-x-1/2 pointer-events-auto group">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: baseDuration, ease: baseEase }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-sm md:text-base font-black text-emerald-950 uppercase tracking-[0.4em] group-hover:text-emerald-600 transition-colors">Sobre</span>
              <motion.div 
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-6 border-t-2 border-l-2 border-emerald-900 rotate-45"
              />
            </motion.div>
          </Link>

          {/* SUL - SERVIÇOS */}
          <Link href="/servicos" className="absolute bottom-33 md:bottom-16 left-1/2 -translate-x-1/2 pointer-events-auto group">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: baseDuration, ease: baseEase }}
              className="flex flex-col items-center gap-2"
            >
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-6 border-b-2 border-r-2 border-emerald-900 rotate-45"
              />
              <span className="text-sm md:text-base font-black text-emerald-950 uppercase tracking-[0.4em] group-hover:text-emerald-600 transition-colors">Serviços</span>
            </motion.div>
          </Link>

          {/* OESTE - DEPOIMENTOS */}
          <Link href="/depoimentos" className="absolute left-6 md:left-93 top-1/2 -translate-y-1/2 pointer-events-auto group">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6, duration: baseDuration, ease: baseEase }}
              className="flex items-center gap-4"
            >
              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-6 border-b-2 border-l-2 border-emerald-900 rotate-45"
              />
              <span className="text-xs md:text-sm font-black text-emerald-950 uppercase tracking-[0.5em] [writing-mode:vertical-lr] rotate-180 group-hover:text-emerald-600 transition-colors">Depoimentos</span>
            </motion.div>
          </Link>

          {/* LESTE - CONTATO */}
          <Link href="/contato" className="absolute right-6 md:right-93 top-1/2 -translate-y-1/2 pointer-events-auto group">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8, duration: baseDuration, ease: baseEase }}
              className="flex items-center gap-4"
            >
              <span className="text-xs md:text-sm font-black text-emerald-950 uppercase tracking-[0.5em] [writing-mode:vertical-lr] group-hover:text-emerald-600 transition-colors">Contato</span>
              <motion.div 
                animate={{ x: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-6 border-t-2 border-r-2 border-emerald-900 rotate-45"
              />
            </motion.div>
          </Link>

        </nav>
      </div>
    </main>
  );
}
