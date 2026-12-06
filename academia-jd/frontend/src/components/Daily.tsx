import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";

export default function DailyPass() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-neutral-950">
      <div className="max-w-4xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5 }}
          className="
            rounded-[32px]
            bg-gradient-to-br
            from-primary/10
            via-white
            to-primary/5
            dark:from-primary/15
            dark:via-neutral-900
            dark:to-neutral-800
            border
            border-primary/20
            shadow-xl
            p-10
          "
        >

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            <div>

              <div className="flex items-center gap-3 mb-5">

                <div className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-primary/15
                  flex
                  items-center
                  justify-center
                ">
                  <CalendarDays
                    className="text-primary"
                    size={28}
                  />
                </div>

                <div>

                  <p className="uppercase tracking-widest text-sm text-zinc-500 dark:text-zinc-400">
                    Quer conhecer a academia?
                  </p>

                  <h2 className="text-3xl font-bold text-black dark:text-white">
                    Faça uma diária
                  </h2>

                </div>

              </div>

              <p className="text-zinc-600 dark:text-zinc-400 max-w-lg">
                Experimente nossa estrutura completa antes de escolher um plano.
                Treine sem compromisso e conheça nossos equipamentos e equipe.
              </p>

            </div>

            <div className="text-center">

              <p className="text-zinc-500 dark:text-zinc-400 uppercase text-sm">
                Valor da diária
              </p>

              <h3 className="text-6xl font-extrabold text-primary my-3">
                R$ 12
              </h3>

              <button
                className="
                  mt-4
                  inline-flex
                  items-center
                  gap-2
                  bg-primary
                  text-black
                  font-semibold
                  px-7
                  py-3
                  rounded-full
                  hover:brightness-110
                  transition
                "
              >
                Seja JD

                <ArrowRight size={18} />

              </button>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}