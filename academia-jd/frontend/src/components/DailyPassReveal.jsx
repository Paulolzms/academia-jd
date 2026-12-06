import { useState } from "react";
import { motion } from "framer-motion";
import TextReveal from "@/components/ui/text-reveal";

export default function DailyPassReveal() {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="
        mt-16 pt-10
        border-t border-gray-200 dark:border-white/10
        flex flex-col md:flex-row items-center justify-between gap-6
      "
    >
      <div>
        <p className="font-heading text-md font-bold uppercase tracking-[0.25em] text-yellow-500 mb-1">
          Quer só experimentar?
        </p>
        <h3 className="text-2xl font-bold text-black dark:text-white">
          Faça uma diária
        </h3>
      </div>

      <div className="min-h-[90px] flex items-center justify-center">
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="
              inline-flex items-center gap-2
              bg-yellow-400 hover:bg-yellow-300
              text-black font-bold
              px-7 py-3 rounded-full
              transition
            "
          >
            Ver valor da diária
          </button>
        ) : (
          <TextReveal
            word="R$ 12"
            showReplayButton={false}
            className="[&_.title]:text-5xl [&_.title]:text-yellow-400 [&_.title]:font-extrabold"
          />
        )}
      </div>
    </motion.div>
  );
}