import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import InfoList from "@/components/InfoList";

export default function Map() {
  return (
    <section
      id="mapa"
      className="overflow-x-clip py-24 px-6 bg-gray-100 dark:bg-neutral-900"
    >
      <div className="max-w-7xl mx-auto">

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-5xl font-bold leading-tight text-black dark:text-white">
            ENCONTRE A
            <br />
            <span className="text-primary">
              ACADEMIA <span className="text-secondary">JD</span>
            </span>
          </h2>

          <p className="mt-5 text-lg text-zinc-600 dark:text-zinc-400">
            Estamos prontos para receber você.
            Venha conhecer nossa estrutura.
          </p>
        </motion.div>

        {/* Conteúdo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* MAPA */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="
              min-w-0
              overflow-hidden
              rounded-3xl
              shadow-2xl
              border
              border-black/10
              dark:border-white/10
            "
          >
            <iframe
              title="Academia JD"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.8628846165966!2d-43.17690952435597!3d-19.930182081458305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa4fff6065ba887%3A0xc0ec6f47d78e68e2!2sAcademia%20JD!5e0!3m2!1spt-BR!2sbr!4v1753240453674!5m2!1spt-BR!2sbr"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* CARD */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="
              min-w-0 
              rounded-3xl
              bg-white
              dark:bg-neutral-800
              shadow-xl
              border
              border-black/10
              dark:border-white/10
              p-5
              sm:p-10
            "
          >
            <div className="space-y-8 sm:space-y-10">

              <InfoList />

              {/* botão */}
              <a
                href="https://maps.google.com/?q=Academia+JD+Rio+Piracicaba"
                target="_blank"
                rel="noreferrer"
                className="
                  mt-4
                  inline-flex
                  items-center
                  gap-3
                  bg-primary
                  hover:brightness-110
                  transition
                  px-7
                  py-4
                  rounded-full
                  font-semibold
                  text-black
                "
              >
                Como chegar
                <ArrowUpRight size={20} />
              </a>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}