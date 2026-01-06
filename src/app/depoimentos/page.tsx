"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { motion, Transition } from "framer-motion";

const DEPOIMENTOS = [
  { 
    id: 1, 
    servico: "Análise e Desenvolvimento", 
    cliente: "Curso NotaOn",
    texto: "O sistema de ensino EAD desenvolvido pela BrasUX superou nossas expectativas de escalabilidade. A visão científica aplicada ao código fez toda a diferença.",
    img: "/notaon.png"
  },
  { 
    id: 2, 
    servico: "Análise de Dados", 
    cliente: "Bruno Vieira",
    texto: "A profundidade na análise de Big Data nos permitiu enxergar padrões que antes eram invisíveis. Decisões baseadas em ciência de verdade.",
    img: "/ads2.png"
  },
  { 
    id: 3, 
    servico: "Arquitetura de Software", 
    cliente: "Erick Russo",
    texto: "Uma engenharia de software impecável. A infraestrutura montada pela BrasUX colaborou para que o Simulai-OAB surgisse de fato.",
    img: "/simulaioab.png"
  },
  { 
    id: 4, 
    servico: "IA e Machine Learning", 
    cliente: "JK Tec Lab",
    texto: "As soluções de automação e IA trouxeram uma eficiência operacional que reduziu nossos custos em 40%. Expertise técnica inquestionável.",
    img: "/ia.png"
  },
  { 
    id: 5, 
    servico: "Consultoria em Tecnologia", 
    cliente: "Vitality Med",
    texto: "A consultoria da BrasUX nos poupou meses de erros. Ter um especialista com 25 anos de T.I. ao lado é um diferencial competitivo enorme.",
    img: "/med.png"
  },
  {
    id: 6, 
    servico: "Projetos e Empreendedorismo", 
    cliente: "Romuel Seixas",
    texto: "Transformaram nossa ideia em um produto viável e tecnológico em tempo recorde. A BrasUX entende o que é empreender com tecnologia.",
    img: "/cb.png"
  },
];

export default function Depoimentos() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // Curva de transição elegante
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const softTransition: Transition = { duration: 1, ease: [0.22, 1, 0.36, 1] };

  return (
    <main className="relative flex h-screen w-screen items-center justify-center p-2">
      
      {/* CARD MAXIMIZADO COM ENTRADA SUAVE */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{duration: 1, ease: "easeOut"}}
        className="z-20 w-[92vw] h-[88vh] flex flex-col bg-white/40 backdrop-blur-2xl rounded-[60px] border border-emerald-900/10 shadow-2xl overflow-hidden relative"
      >
        
        <div className="w-full h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {DEPOIMENTOS.map((item) => (
              <div key={item.id} className="min-w-full flex-[0_0_100%] h-full flex flex-col p-10 md:p-20">
                
                {/* Título com animação de fade e deslize */}
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-8 md:mb-12 text-center"
                >
                  <h2 className="text-3xl md:text-5xl font-black text-emerald-950 uppercase tracking-tighter drop-shadow-sm">
                    {item.servico}
                  </h2>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 192 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="h-2.5 bg-emerald-600 rounded-full mx-auto mt-6"
                  />
                </motion.div>

                {/* Área do Depoimento */}
                <div className="grow flex flex-col md:flex-row mb-23 items-center gap-10 md:gap-16 overflow-hidden">
                  
                  {/* Imagem com leve zoom out ao entrar */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 1.1 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full md:w-[50%] h-64 md:h-full rounded-[40px] overflow-hidden shadow-2xl border-8 border-white/50"
                  >
                    <Image 
                      src={item.img} 
                      alt={item.servico} 
                      fill 
                      className="object-cover"
                      priority
                    />
                  </motion.div>

                  {/* Texto do Depoimento com efeito de revelação */}
                  <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-[50%] flex flex-col justify-center text-center md:text-left px-4"
                  >
                    <motion.span 
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                      className="text-emerald-600 text-6xl font-serif mb-4 leading-none"
                    >
                      “
                    </motion.span>
                    <p className="text-emerald-950 font-extrabold text-2xl md:text-4xl leading-tight mb-6 italic">
                      {item.texto}
                    </p>
                    <p className="text-emerald-900 font-black text-lg md:text-xl uppercase tracking-widest">
                      — {item.cliente}
                    </p>
                  </motion.div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTROLES COM MICRO-INTERAÇÃO */}
        <div className="absolute bottom-10 left-0 right-0 flex items-center justify-center gap-20 pointer-events-auto">
          <motion.button 
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollPrev}
            className="group flex h-20 w-20 items-center justify-center rounded-full bg-emerald-900/10 border-4 border-emerald-900/20 text-emerald-950 hover:bg-emerald-900 hover:text-white transition-all shadow-xl"
          >
            <span className="text-4xl font-black">←</span>
          </motion.button>
          
          <div className="hidden md:block text-emerald-900/40 font-black tracking-[0.6em] text-sm uppercase">
            FEEDBACK CLIENTES
          </div>

          <motion.button 
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollNext}
            className="group flex h-20 w-20 items-center justify-center rounded-full bg-emerald-900/10 border-4 border-emerald-900/20 text-emerald-950 hover:bg-emerald-900 hover:text-white transition-all shadow-xl"
          >
            <span className="text-4xl font-black">→</span>
          </motion.button>
        </div>
      </motion.div>

    </main>
  );
}
