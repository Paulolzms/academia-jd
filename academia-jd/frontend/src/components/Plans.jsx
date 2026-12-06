import { motion } from "framer-motion";
import { Check } from "lucide-react";
import DailyPassReveal from "@/components/DailyPassReveal";

export default function Plans() {

  const plans = [
    {
      name: "2 DIAS NA SEMANA",
      price: "R$90",
      period: "/mês",
      desc: "Ideal para quem busca manter uma rotina de treinos com flexibilidade.",
      popular: false,
      benefits: [
        "Treine 2x por semana",
        "Acesso aos equipamentos",
        "Horário livre dentro do funcionamento",
      ],
    },

    {
      name: "SEGUNDA A SÁBADO",
      price: "R$105",
      period: "/mês",
      desc: "Plano completo para quem quer treinar todos os dias e evoluir mais rápido.",
      popular: true,
      benefits: [
        "Treinos de segunda a sábado",
        "Acesso ilimitado",
        "Maior frequência de treino",
        "Melhor custo-benefício",
      ],
    },

    {
      name: "3 DIAS NA SEMANA",
      price: "R$100",
      period: "",
      desc: "Equilíbrio perfeito entre frequência e resultados.",
      popular: false,
      benefits: [
        "Treine 3x por semana",
        "Acesso aos equipamentos",
        "Horário livre",
        "Evolução constante",
      ]
    },
  ];
  return (

    <section
      id="planos"
      className="
        bg-gray-100
        dark:bg-neutral-950
        py-32
        px-6
        text-gray-900
        dark:text-white
        transition-colors
        duration-300
      "
    >

      <div className="max-w-7xl mx-auto">


        {/* Título */}

        <div className="text-center mb-16">

          <h2
            className="
              font-heading
              tracking-wide
              text-5xl
              font-bold
              mb-5
              leading-tight
              text-black
              dark:text-white
            "
          >
            ESCOLHA O PLANO IDEAL PARA
            <span className="text-yellow-400">
              {" "}ALCANÇAR SEUS OBJETIVOS
            </span>

          </h2>

          <p
            className="
              text-gray-500
              dark:text-white/60
              text-lg
            "
          >
            Planos acessíveis, estrutura completa e acompanhamento
            para você evoluir todos os dias.
          </p>

        </div>

        {/* Cards */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-8
          "
        >
          {plans.map((plan,index)=>(
            <motion.div
              key={plan.name}
              initial={{
                opacity:0,
                y:30,
              }}

              whileInView={{
                opacity:1,
                y:0,
              }}

              viewport={{
                once:true,
              }}

              transition={{
                duration:0.5,
                delay:index*0.1,
              }}

              className={`
                relative
                flex
                flex-col
                rounded-3xl
                p-8
                border
                transition-all
                duration-300
                ${
                  plan.popular
                  ?
                  `
                  bg-white
                  dark:bg-neutral-900
                  border-secondary
                  shadow-[0_0_40px_rgba(231, 190, 27, 0.2)]
                  `
                  :
                  `
                  bg-white
                  dark:bg-neutral-900
                  border-gray-200
                  dark:border-white/10
                  `
                }

              `}

            >


              {
                plan.popular && (

                  <div
                    className="
                      absolute
                      -top-4
                      left-1/2
                      -translate-x-1/2
                      bg-primary
                      text-black
                      px-5
                      py-1
                      rounded-full
                      text-sm
                      font-bold
                    "
                  >
                    MAIS POPULAR
                  </div>

                )
              }

              <h3
                className="
                  text-xl
                  font-bold
                  mb-3
                  text-black
                  dark:text-white
                "
              >
                {plan.name}
              </h3>

              <div
                className="
                  flex
                  items-end
                  gap-1
                  mb-4
                "
              >

                <span
                  className="
                    text-4xl
                    font-bold
                    text-black
                    dark:text-white
                  "
                >
                  {plan.price}
                </span>

                <span
                  className="
                    text-gray-500
                    dark:text-white/60
                  "
                >
                  {plan.period}
                </span>


              </div>

              <p
                className="
                  text-gray-500
                  dark:text-white/60
                  mb-8
                "
              >
                {plan.desc}
              </p>

              <ul
                className="
                  space-y-4
                  mb-8
                  flex-grow
                "
              >

                {
                  plan.benefits.map((benefit)=>(

                    <li
                      key={benefit}
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >

                      <Check
                        size={18}
                        className="
                          text-yellow-400
                        "
                      />


                      <span
                        className="
                          text-gray-700
                          dark:text-white/80
                        "
                      >
                        {benefit}
                      </span>
                    </li>
                  ))
                }
              </ul>
              <button
                className="
                  w-full
                  bg-yellow-400
                  hover:bg-yellow-300
                  text-black
                  font-bold
                  py-3
                  rounded-full
                  transition
                "
              >
                Assinar
              </button>
            </motion.div>
          ))}
        </div>

        <DailyPassReveal />

      </div>


    </section>

  );
}