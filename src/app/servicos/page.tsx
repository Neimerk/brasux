"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
// Adicionamos Variants aqui
import { motion, Variants } from "framer-motion";

const SERVICOS = [
  { 
    id: 1, 
    title: "Análise e Desenvolvimento de Sistemas", 
    subtitle: "Transformamos complexidade em soluções claras, escaláveis e elegantes.",
    desc: "Nossa abordagem une o levantamento minucioso de requisitos à excelência na escrita de código.",
    fullText: "Código limpo, arquitetura sólida e experiências que fazem sentido para quem usa.",
    img: "/ads.png",
    tools: ["/next.svg", "/react.svg", "/node.svg", "/ts.svg"]
  },
  { 
    id: 2, 
    title: "Análise de Dados", 
    subtitle: "Dados só geram valor quando fazem sentido.",
    desc: "Estruturamos, analisamos e visualizamos dados para apoiar decisões conscientes.", 
    fullText: "Menos achismo. Mais evidência.",
    img: "/simb-dados.png",
    tools: ["/python.svg", "/r.svg", "/sql.svg", "/powerbi.svg"]
  },
  { 
    id: 3, 
    title: "Engenharia e Arquitetura de Software", 
    subtitle: "Software bem projetado cresce com o negócio.",
    desc: "Desenhamos e desenvolvemos sistemas sólidos, escaláveis e sustentáveis.", 
    fullText: "Menos trabalho. Mais estrutura",
    img: "/eng.png",
    tools: ["/docker.svg", "/k8s.svg", "/postgres.svg"]
  },
  { 
    id: 4, 
    title: "Soluções em IA e Machine Learning", 
    subtitle: "Inteligência Artificial só funciona quando resolve problemas reais.",
    desc: "Aplicamos IA e Machine Learning de forma estratégica, conectando dados e contexto.", 
    fullText: "Menos hype. Mais resultado.",
    img: "/ia2.png" ,
    tools: ["/pytorch.svg", "/tensor.svg", "/openai.svg"]
  },
  { 
    id: 5, 
    title: "Consultoria em Tecnologia", 
    subtitle: "Decidir bem em tecnologia é uma vantagem competitiva.",
    desc: "Apoiamos empresas na tomada de decisões técnicas conscientes.", 
    fullText: "Menos dúvida. Mais clareza.",
    img: "/req.png",
    tools:["/aws.svg", "/azure.svg", "/gpc.svg", "/terraform.svg"]
  },
  { 
    id: 6, 
    title: "Projetos, Ideias e Empreendedorismo", 
    subtitle: "Boas ideias precisam de direção para virar negócio.",
    desc: "Ajudamos a transformar ideias em projetos viáveis, estruturando visão e produto.", 
    fullText: "Menos improviso. Mais caminho.",
    img: "/ideias.png",
    tools: ["/jira.svg", "/figma.svg", "/github.svg", "/latex.svg"]
  },
];

export default function Servicos() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // CORREÇÃO AQUI: Adicionado o tipo Variants e tipado o parâmetro i como number
  const toolVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: 0.5 + i * 0.1,
        duration: 0.5,
        ease: "backOut"
      }
    })
  };

  return (
    <main className="relative flex h-screen w-screen items-center justify-center p-2">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-20 w-[92vw] h-[88vh] flex flex-col bg-white/40 backdrop-blur-2xl rounded-[60px] border border-emerald-900/10 shadow-2xl overflow-hidden relative"
      >
        
        <div className="w-full h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {SERVICOS.map((item) => (
              <div key={item.id} className="min-w-full flex-[0_0_100%] h-full flex flex-col p-10 md:p-16 lg:p-20">
                
                {/* Título e Subtítulo Animados */}
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="mb-6 md:mb-10 text-center"
                >
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-emerald-950 uppercase tracking-tighter">
                    {item.title}
                  </h2>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-emerald-800 uppercase tracking-tighter">
                    {item.subtitle}
                  </h3>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 150 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="h-2 bg-emerald-600 rounded-full mx-auto mt-4"
                  />
                </motion.div>

                {/* Área de Conteúdo Central */}
                <div className="grow flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16 overflow-hidden mb-16">
                  
                  {/* Imagem com Hover Orgânico */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="relative w-full md:w-[50%] h-48 md:h-100 lg:h-full rounded-[40px] overflow-hidden shadow-2xl border-4 md:border-8 border-white/50"
                  >
                    <Image src={item.img} alt={item.title} fill className="object-cover" priority />
                  </motion.div>

                  {/* Textos Informativos com Fade In */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="w-full md:w-[50%] flex flex-col justify-center text-center md:text-left space-y-4 md:space-y-6"
                  >
                    <p className="text-emerald-900 font-black text-xl md:text-3xl lg:text-4xl leading-tight">
                      {item.desc}
                    </p>
                    <p className="text-emerald-950/80 font-medium text-base md:text-lg lg:text-xl italic leading-relaxed">
                      {item.fullText}
                    </p>
                  </motion.div>
                </div>

                {/* LOGOS DAS FERRAMENTAS COM ANIMAÇÃO INDIVIDUAL */}
                <div className="flex flex-wrap gap-6 items-start justify-start pt-0 mb-0">
                  {item.tools.map((tool, idx) => (
                    <motion.div 
                      key={idx}
                      custom={idx}
                      variants={toolVariants}
                      initial="hidden"
                      whileInView="visible"
                      animate={{
                        y: [0, -5, 0], // Flutuação infinita individual
                      }}
                      transition={{
                        y: { duration: 3 + idx, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="relative w-13 md:w-20 h-13 md:h-20 bottom-12"
                    >
                      <Image src={tool} alt="tool icon" fill className="object-contain grayscale hover:grayscale-0 transition-all duration-500" />
                    </motion.div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* CONTROLES NAVEGAÇÃO */}
        <div className="absolute bottom-6 md:bottom-10 left-0 right-0 flex items-center justify-center gap-10 md:gap-20 pointer-events-auto">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollPrev}
            className="group flex h-14 w-14 md:h-20 md:w-20 items-center justify-center rounded-full bg-emerald-900/10 border-2 md:border-4 border-emerald-900/20 text-emerald-950 hover:bg-emerald-900 hover:text-white transition-all shadow-xl"
          >
            <span className="text-2xl md:text-4xl font-black group-hover:-translate-x-2 transition-transform">←</span>
          </motion.button>
          
          <div className="hidden md:block text-emerald-900/40 font-black tracking-[0.6em] text-sm uppercase">
            SERVIÇOS BRASUX
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollNext}
            className="group flex h-14 w-14 md:h-20 md:w-20 items-center justify-center rounded-full bg-emerald-900/10 border-2 md:border-4 border-emerald-900/20 text-emerald-950 hover:bg-emerald-900 hover:text-white transition-all shadow-xl"
          >
            <span className="text-2xl md:text-4xl font-black group-hover:translate-x-2 transition-transform">→</span>
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
}
