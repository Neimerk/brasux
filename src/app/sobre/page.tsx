"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
// Adicionamos Variants à lista de imports do framer-motion
import { motion, AnimatePresence, Variants } from "framer-motion";

const SOBRE_CONTEUDO = [
  {
    id: 1,
    title: "Visão",
    desc: "Não acreditamos em tecnologia complicada por natureza.",
    detail: "Na BrasUX, cada solução nasce do entendimento profundo do problema — e evolui com clareza, estética e responsabilidade técnica.",
    img: "/visao.png"
  },
  { 
    id: 2, 
    title: "A Origem", 
    desc: "Somos uma equipe de Engenheiros, Arquitetos e Analistas de Software que se uniu em prol da pesquisa e desenvolvimento de sistemas, integrando IA e Machine Learning.", 
    detail: "Nossa experiência ultrapassa os dois séculos e meio mergulhados na Tecnologia da Informação (T.I.), tanto em hardware quanto software.",
    img: "/equipe.png"
  },
  { 
    id: 3, 
    title: "Especialista Tech", 
    desc: "CEO/Fundador, Alberto Neimerk: físico, matemático e cientista tecnológico; pós-graduado em Análise de Dados, Big Data, Engenharia de Software, IA e Machine Learning.",
    detail: "Sua espertise, com mais de 25 anos de experiência em T.I., agregada a uma equipe de administradores, gestores, arquitetos e desenvolvedores faz com que a BrasUX seja uma parceira indispensável para o campo da pesquisa e inovação tecnológica.",
    img: "/albertoSobre.png"
  },
  {
    id: 4,
    title: "Pesquisa em Tecnologia",
    desc: "Desenvolvemos pesquisas em Engenharia de Software e UX, Análise de Dados para Tomada de Decisão, e IA e Machine Learning direcionados à UX.",
    img: "/pesquisa.png"
  },
  { 
    id: 5, 
    title: "Nossa Missão", 
    desc: "Nosso trabalho é transformar a complexidade da tecnologia em simplicidade e valor tangível, garantindo que a Inteligência serve ao Propósito Humano.", 
    detail: "Não apenas codificamos. Estabelecemos os fundamentos tecnológicos e estratégicos para que sua visão digital seja escalável.",
    img: "/missao.png" 
  },
];

export default function Sobre() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // CORREÇÃO: Aplicamos o tipo Variants aqui
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.2 }
    }
  };

  // CORREÇÃO: Aplicamos o tipo Variants aqui também
  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  return (
    <main className="relative flex h-screen w-screen items-center justify-center p-2">
      
      {/* CARD MAXIMIZADO COM ENTRADA SUAVE */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="z-20 w-[92vw] h-[88vh] flex flex-col bg-white/40 backdrop-blur-2xl rounded-[60px] border border-emerald-900/10 shadow-2xl overflow-hidden relative"
      >
        
        <div className="w-full h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {SOBRE_CONTEUDO.map((item) => (
              <div key={item.id} className="min-w-full flex-[0_0_100%] h-full flex flex-col p-10 md:p-20">
                
                {/* Título com animação de escala */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className="mb-6 md:mb-10 text-center"
                >
                  <motion.h2 
                    variants={itemVariants}
                    className="text-4xl md:text-6xl font-black text-emerald-950 uppercase tracking-tighter drop-shadow-sm"
                  >
                    {item.title}
                  </motion.h2>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 192 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="h-2.5 bg-emerald-600 rounded-full mx-auto mt-6"
                  ></motion.div>
                </motion.div>

                {/* Área de Conteúdo */}
                <div className="grow flex flex-col md:flex-row items-center gap-10 md:gap-16 overflow-hidden mb-12">
                  
                  {/* Imagem com efeito de flutuação e borda suave */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1 }}
                    className="relative w-full md:w-[50%] h-[90%] md:h-full rounded-[40px] overflow-hidden shadow-2xl border-8 border-white/50"
                  >
                    <Image 
                      src={item.img} 
                      alt={item.title} 
                      fill 
                      className="object-cover"
                      priority
                    />
                  </motion.div>

                  {/* Texto detalhado com fade-in lateral */}
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    className="w-full md:w-[50%] flex flex-col justify-center text-center md:text-left px-4 space-y-6"
                  >
                    <motion.p variants={itemVariants} className="text-emerald-900 font-extrabold text-xl md:text-2xl leading-tight">
                      {item.desc}
                    </motion.p>
                    <motion.p variants={itemVariants} className="text-emerald-950 font-medium text-lg md:text-2xl leading-relaxed opacity-90 italic">
                      {item.detail}
                    </motion.p>
                  </motion.div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTROLES COM HOVER MAGNÉTICO */}
        <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-20 pointer-events-auto">
          <motion.button 
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollPrev}
            className="group flex h-20 w-20 items-center justify-center rounded-full bg-emerald-900/10 border-4 border-emerald-900/20 text-emerald-950 hover:bg-emerald-900 hover:text-white transition-all shadow-xl"
          >
            <span className="text-4xl font-black">←</span>
          </motion.button>
          
          <div className="hidden md:block text-emerald-900/40 font-black tracking-[0.6em] text-sm uppercase">
            Sobre a BrasUX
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
