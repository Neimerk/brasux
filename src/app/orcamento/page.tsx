"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Transition } from "framer-motion";

export default function Orcamento() {
  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const softTransition: Transition = { 
    duration: 0.8, 
    ease: [0.22, 1, 0.36, 1] 
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCarregando(true);

    const formData = new FormData(e.currentTarget);
    // Adicionamos sua chave de acesso diretamente nos dados do envio
    formData.append("access_key", "e9358519-bdf9-4706-adf1-4b7ecadfc3ac");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setEnviado(true);
        // Opcional: Reseta o estado após 6 segundos para permitir novo envio
        setTimeout(() => setEnviado(false), 6000);
      } else {
        alert("Ocorreu um erro ao enviar sua mensagem. Tente novamente.");
      }
    } catch (error) {
      alert("Erro de conexão com o servidor de e-mail.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="relative flex h-screen w-screen items-center justify-center p-4 overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={softTransition}
        className="z-20 w-[94vw] h-[90vh] flex flex-col md:flex-row bg-white/40 backdrop-blur-2xl rounded-[60px] border border-emerald-900/10 shadow-2xl overflow-hidden relative"
      >
        
        {/* LADO ESQUERDO: FRASE DE IMPACTO E VISUAL */}
        <div className="w-full md:w-1/2 h-full p-10 lg:p-20 flex flex-col justify-between bg-emerald-900/5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, ...softTransition }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-emerald-950 uppercase tracking-tighter mb-4 leading-none">
              Onde a Ciência <br />
              <span className="text-emerald-600 italic font-serif lowercase tracking-normal">encontra a</span> <br />
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-900 bg-clip-text text-transparent">Performance</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-2 bg-emerald-600 rounded-full mb-8"
            />
            
            <p className="text-emerald-900 font-bold text-lg md:text-xl leading-relaxed max-w-md opacity-80">
              Transformamos visões complexas em arquiteturas sólidas. Seu projeto merece a precisão de um especialista.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, ...softTransition }}
            whileHover={{ scale: 1.02 }}
            className="relative w-full h-48 md:h-72 rounded-[40px] overflow-hidden border-8 border-white/60 shadow-2xl mt-8"
          >
            <Image 
              src="/orcamento.png" 
              alt="Análise de Projeto" 
              fill 
              className="object-cover" 
              priority
            />
          </motion.div>
        </div>

        {/* LADO DIREITO: FORMULÁRIO COM WEB3FORMS */}
        <div className="w-full md:w-1/2 h-full p-10 lg:p-20 flex flex-col justify-center relative bg-white/10">
          
          <AnimatePresence mode="wait">
            {!enviado ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={softTransition}
                className="w-full"
              >
                <div className="mb-8">
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-950 uppercase tracking-tight">
                    Inicie seu projeto
                  </h3>
                  <p className="text-emerald-800 font-medium italic opacity-70">
                    Preencha os campos abaixo e receba uma análise técnica em 24h.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 pointer-events-auto">
                  {/* Campos do formulário com atributo 'name' para o Web3Forms reconhecer */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Nome</label>
                      <input name="nome" required type="text" placeholder="Nome completo" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">WhatsApp</label>
                      <input name="whatsapp" required type="tel" placeholder="(00) 00000-0000" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all shadow-sm" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Serviço de Interesse</label>
                    <div className="relative">
                      <select name="servico" className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all appearance-none cursor-pointer">
                        <option>Desenvolvimento de Sistemas</option>
                        <option>Análise de Dados</option>
                        <option>Engenharia de Software</option>
                        <option>IA e Machine Learning</option>
                        <option>Consultoria Especializada</option>
                        <option>Projetos e Ideias</option>
                      </select>
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-900">▼</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-900 font-black uppercase text-[10px] tracking-widest ml-2">Descrição do Projeto</label>
                    <textarea name="mensagem" required rows={3} placeholder="Conte-nos um pouco sobre seu desafio tecnológico..." className="w-full bg-white/60 border-2 border-emerald-900/10 rounded-2xl p-4 text-emerald-950 font-bold outline-none focus:border-emerald-600 focus:bg-white transition-all resize-none shadow-sm" />
                  </div>

                  <motion.button 
                    disabled={carregando}
                    whileHover={{ scale: 1.02, backgroundColor: "#059669" }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-emerald-600 text-white font-black uppercase tracking-[0.3em] py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{carregando ? "Enviando..." : "🚀 Solicitar Análise Gratuita"}</span>
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div 
                key="sucesso"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <motion.div 
                  initial={{ rotate: -180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-5xl mx-auto shadow-inner"
                >
                  ✓
                </motion.div>
                <h3 className="text-3xl font-black text-emerald-950 uppercase tracking-tight">Recebemos seu projeto!</h3>
                <p className="text-emerald-900 font-bold text-lg opacity-80">
                  Nossa equipe técnica já foi notificada. <br />
                  Prepare-se para o próximo nível.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
