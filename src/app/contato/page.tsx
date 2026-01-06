"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";

export default function Contato() {
  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const softTransition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

  const listVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { 
        delay: 0.3 + i * 0.1, 
        duration: softTransition.duration,
        ease: softTransition.ease
      }
    })
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCarregando(true);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "e9358519-bdf9-4706-adf1-4b7ecadfc3ac");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setEnviado(true);
        setTimeout(() => setEnviado(false), 6000);
      } else {
        alert("Erro ao enviar. Tente novamente.");
      }
    } catch (error) {
      alert("Erro de conexão.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-screen items-center justify-center p-4 md:p-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={softTransition}
        // CORREÇÃO: md:flex-row garante que fiquem lado a lado no desktop
        className="z-20 w-[95vw] md:w-[92vw] min-h-[85vh] flex flex-col md:flex-row bg-white/40 backdrop-blur-2xl rounded-[40px] md:rounded-[60px] border border-emerald-900/10 shadow-2xl overflow-hidden"
      >
        {/* LADO ESQUERDO: CONTEÚDO */}
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-20 flex flex-col justify-between bg-emerald-900/5 border-b md:border-b-0 md:border-r border-emerald-900/10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <h2 className="text-4xl md:text-6xl font-black text-emerald-950 uppercase tracking-tighter mb-4">
              Vamos Conversar?
            </h2>
            <div className="w-24 h-2 bg-emerald-600 rounded-full mb-10"></div>
            
            <div className="space-y-6 md:space-y-8">
              {[
                { label: "E-mails Profissionais", content: ["contato@brasux.com.br", "orcamento@brasux.com.br"] },
                { label: "WhatsApp", content: ["+55 (21) 9 9963-8993", "+55 (48) 9 8816-7596"] },
                { label: "Atendimento", content: ["Global - Base Brasil"] }
              ].map((item, i) => (
                <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={listVariants}>
                  <h3 className="text-emerald-900 font-black uppercase tracking-widest text-[10px] md:text-xs mb-1 md:mb-2 opacity-70">
                    {item.label}
                  </h3>
                  {item.content.map((text, idx) => (
                    <p key={idx} className="text-emerald-950 font-bold text-lg md:text-xl lg:text-2xl break-words">
                      {text}
                    </p>
                  ))}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full h-40 md:h-56 lg:h-64 rounded-3xl overflow-hidden border-4 border-white/60 shadow-lg mt-8 hidden md:block"
          >
            <Image src="/contato.png" alt="Escritório" fill className="object-cover" />
          </motion.div>
        </div>

        {/* LADO DIREITO: FORMULÁRIO */}
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-20 flex flex-col justify-center bg-white/5">
          <AnimatePresence mode="wait">
            {!enviado ? (
              <motion.div 
                key="form-contato" 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <h3 className="text-emerald-900 font-bold text-xl md:text-2xl mb-8 leading-tight">
                  Preencha o formulário e nossa equipe técnica entrará em contato:
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Seu Nome</label>
                    <input name="nome" required type="text" placeholder="Nome completo" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm" />
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Seu E-mail</label>
                    <input name="email" required type="email" placeholder="email@empresa.com" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm" />
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Mensagem</label>
                    <textarea name="mensagem" required rows={4} placeholder="Como podemos ajudar seu negócio hoje?" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm resize-none" />
                  </div>

                  <motion.button 
                    disabled={carregando}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-emerald-900 text-white font-black uppercase tracking-[0.2em] md:tracking-[0.3em] py-4 md:py-6 rounded-2xl shadow-xl disabled:opacity-50 transition-colors hover:bg-emerald-800"
                  >
                    {carregando ? "Enviando..." : "Enviar Mensagem"}
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="sucesso-contato" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-20">
                <div className="text-7xl text-emerald-600 mb-4">✓</div>
                <h3 className="text-3xl font-black text-emerald-950 uppercase">Mensagem Enviada!</h3>
                <p className="text-emerald-900 font-bold italic text-lg opacity-80">Responderemos o mais breve possível.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
