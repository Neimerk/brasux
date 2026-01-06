import Image from 'next/image';
import './globals.css';
import HamburgerMenu from '@/components/HamburgerMenu'; 
import FloatingCTA from "@/components/FloatingCTA"; // Corrigido: caminho e sintaxe
import { Metadata } from 'next';

export const  metadata: Metadata = {
  title: "BrasUX - SoluTec",
  description: "Tecnologia em harmonia com o seu negócio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='pt-br'>
      <body className='relative min-h-screen overflow-x-hidden antialiased'>
        
        {/* 1. Imagem de Fundo Fixa - Camada mais baixa (-z-10) */}
        <div className='fixed inset-0 -z-20 h-screen w-screen overflow-hidden'>
          <Image 
            src="tela.png"
            alt='Imagem de Background'
            fill
            quality={100}
            priority
            className='object-cover' // Alterado para cover para evitar distorção
          />
        </div>

        {/* 2. Menu Hamburguer - Camada z-50 */}
        <HamburgerMenu />

        {/* 3. Botão de Orçamento Flutuante - Camada z-[100] (Sobre tudo) */}
        <FloatingCTA />

        {/* 4. Conteúdo das páginas - Camada intermediária (z-10) */}
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>

        {/* 5. Área Fixa Inferior (Branding) - Camada z-30 */}
        <footer className="fixed grid grid-cols-1 bottom-0 md:bottom-4 left-2 z-30 items-center pointer-events-none">
        {/* Logo com Glow */}
        <div className="relative w-10 h-10  md:w-12 md:h-12 left-6 spointer-events-auto drop-shadow-[0_0_8px_rgba(5,150,105,0.5)]">
          <Image 
            src="/logo-brasux.svg" 
            alt="BrasUX Logo" 
            fill
            className="object-contain"
          />
        </div>
        
        {/* Texto com fundo degradê sutil para legibilidade */}
        <div className="flex flex-col text-emerald-950 pointer-events-auto bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/30 shadow-sm">
          <span className="text-[10px] md:text-xl font-black tracking-tighter leading-none">
            <span className='text-green-600'>Bras</span><span className='text-green-900 text-[25px]'>ux</span> SoluTec
          </span>
          <span className="text-[8px] md:text-[10px] font-bold opacity-80">
            Ciência e Tecnologia em harmonia.
          </span>
          <span className="text-[8px] md:text-[10px] font-bold opacity-90 leading-tight">
            © 2025 • Todos os direitos reservados
          </span>
          
        </div>
      </footer>

      </body>
    </html>
  );
}
