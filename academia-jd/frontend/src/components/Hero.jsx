import { motion } from "framer-motion";
import PixelBlast from "../effects/background/PixelBlast"

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-black"
    >
      {/* Background PixelBlast */}
      <div className="absolute inset-0 z-0">
        <PixelBlast 
          pixelSize={4}
          patternDensity={0.65}
          patternScale={1.6}
          speed={0.25}
          edgeFade={0.15}
        />
      </div>

      {/* Conteúdo */}
      <div className="relative z-20 h-full items-center px-10">
        <motion.div
          className="max-w-2xl border-l-4 border-red-600 pl-8 text-left text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-heading tracking-wide leading-tight text-6xl mb-6">
            TRANSFORME
            <br />
            SEU CORPO
            <br />
            <span className="text-yellow-500">E SUA VIDA!</span>
          </h2>

          <p className="font-sans text-xl text-gray-200 max-w-lg">
            Alcance seus objetivos com uma estrutura moderna e profissionais
            qualificados.
          </p>

          <button className="mt-8 rounded-lg bg-yellow-500 px-8 py-3 font-heading tracking-wide text-black transition-all duration-300 hover:scale-105 hover:bg-red-600 hover:text-white">
            CONHEÇA NOSSOS PLANOS
          </button>
        </motion.div>
      </div>
    </section>
  );
}
