"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";

export default function VipLandingPage() {
  const whatsappLink = "https://chat.whatsapp.com/Fky8u0DurrCGOIiwb7Xhwu";

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans">
      {/* HEADER */}
      <header className="w-full py-6 flex justify-center bg-laonda-brown text-white shadow-md z-50 sticky top-0">
        <h1 className="text-2xl font-light tracking-widest uppercase">LA ONDA</h1>
      </header>

      {/* HERO SECTION */}
      <section className="relative w-full px-6 py-20 md:py-32 flex flex-col items-center text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-3xl"
        >
          <span className="text-sm font-semibold tracking-widest text-laonda-brown uppercase mb-4 block">
            Pré-Lançamento Exclusivo // 11.05
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-gray-900 mb-6 leading-tight">
            Descubra a Nova Coleção <br /> Antes de Todo Mundo.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Junte-se ao nosso <strong className="text-laonda-brown">Grupo VIP</strong> e tenha acesso antecipado às peças, condições especiais e garanta <strong className="text-laonda-brown">10% OFF</strong> na sua primeira compra.
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-laonda-brown text-white px-8 py-4 rounded-full text-lg font-medium shadow-xl hover:bg-[#7a5946] transition-all"
          >
            Entrar no Grupo VIP
            <ArrowRight className="w-5 h-5" />
          </motion.a>
          <p className="mt-4 text-xs text-gray-500 uppercase tracking-wide">
            Vagas Limitadas. Grupo Silencioso.
          </p>
        </motion.div>
      </section>

      {/* BENEFÍCIOS SECTION */}
      <section className="bg-laonda-sand py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-serif text-center mb-16 text-laonda-brown"
          >
            Por que ser uma La Girl VIP?
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<Star className="w-8 h-8 text-laonda-brown" />}
              title="Acesso Antecipado"
              description="Compre a nova coleção dia 11.05, um dia antes da abertura oficial para o público geral."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Sparkles className="w-8 h-8 text-laonda-brown" />}
              title="10% OFF Exclusivo"
              description="Garanta o cupom LAGIRL e aplique na sua primeira compra das novas cápsulas."
              delay={0.3}
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-laonda-brown" />}
              title="Mix and Match Garantido"
              description="As melhores cores e tamanhos esgotam rápido. No VIP, você garante a montagem do seu jeito."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* SNEAK PEEK / BRANDING */}
      <section className="py-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="aspect-[4/5] bg-gray-200 rounded-2xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-20 flex items-end p-8">
               <h3 className="text-white text-3xl font-serif drop-shadow-md">Made in Brasil. <br/> Feito para você.</h3>
            </div>
            <Image 
              src="/biquini-1.jpg" 
              alt="La Onda Beachwear" 
              fill
              className="object-cover z-10" 
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 space-y-6"
        >
          <h3 className="text-3xl md:text-4xl font-serif text-gray-900">
            A sofisticação encontra a praia.
          </h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            Nossas peças são de produção própria, pensadas milimetricamente para abraçar o seu corpo. No nosso lançamento, você terá a liberdade de misturar e combinar tops e calcinhas da forma que quiser.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg font-medium">
            Mas atenção: a produção é limitada. Quem estiver no grupo VIP terá o privilégio da escolha.
          </p>
          
          <div className="pt-6">
             <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:bg-gray-800 transition-all"
            >
              Quero meu Acesso VIP
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm">
        <p>© 2026 La Onda Beachwear. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}

// Componente auxiliar para os cards de benefícios
function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
    >
      <div className="bg-[#FDFBF7] p-4 rounded-full mb-6">
        {icon}
      </div>
      <h4 className="text-xl font-semibold text-gray-900 mb-3">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
