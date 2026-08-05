import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Plans() {
  const [page, setPage] = useState(0);

  const plans = [
    {
      name: "Mensal", 
      desc: "Plano básico sem fidelidade", 
      price: "R$99", 
      period: "/mês", 
      color: "white", 
      popular: false, 
      benefits: [
        "Sem contrato", 
        "Acesso livre", 
        "Horário livre"
      ]
    },
    { 
      name: "Trimestral", 
      desc: "Melhor custo-bebefício", 
      price: "R$109",
      period: "/mês", 
      color: "white", 
      popular: true, 
      benefits: [
        "3 meses de fidelidade", 
        "Avaliação física", 
        "Treino personalizado", 
        "10% de desconto"
      ] 
    },
    { 
      name: "Anual", 
      desc: "Máxima economia", 
      price: "R$1045", 
      benefits: [
        "12 meses de fidelidade", 
        "Personal incluso", "Maior desconto", 
        "Brinde exclusivo"
      ] 
    },
  ];

  const visiblePlans = plans.slice(page, page + 2);

  return (
    <section id="planos" className="p-8 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">

      <h2 className="font-heading tracking-wide leading-tight text-5xl font-bold text-center">
        ESCOLHA O PLANO IDEAL PARA
        <span className="text-yellow-400"> ALCANÇAR SEUS OBJTIVOS</span>
      </h2>

      <p className="text-center text-gray-500 mt-5 text-lg mb-7">
        Planos acessíveis, estrutura completa e acompanhamento para você evoluir todos os dias.
      </p>

      <div className="relative w-fit mx-auto mt-14">
        {page > 0 && (

          <button
            onClick={() => setPage(page - 1)}
            className="
              absolute 
              left-0 
              top-1/2 
              -translate-y-1/2 
              -translate-x-12
              w-12 
              h-12 
              rounded-full 
              bg-yellow-400 
              hover:bg-yellow-500 
              flex 
              items-center 
              justify-center 
              shadow-lg 
              transition-all 
              duration-300 
              z-10
            "
          >
            <ChevronLeft />
          </button>
        )} 
        <div className="grid md:grid-cols-2 gap-8 justify-items-center">
          {visiblePlans.map((plan, i) => (

            <div key={i} className="bg-white dark:bg-gray-700 p-6 rounded-3xl shadow p-8 w-full max-w-md w-[300px] flex flex-col">

              <h4 className="text-xl font-bold">{plan.name}</h4>
              <p className="text-gray-500">{plan.desc}</p>
              <p className="text-3xl font-bold my-4">{plan.price}</p>
              <ul className="space-y-3 mt-8 flex-grow mb-4">
                {plan.benefits.map((b, j) => (
                  <li key={j}>✅ {b}</li>
                ))}
              </ul>
              
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 mt-auto w-full rounded-full transition duration-300">
                Assinar
              </button>

            </div>

          ))}
        </div>
        {page < plans.length - 2 && (
          <button
            onClick={() => setPage(page + 1)}
            className="
              absolute
              right-0
              top-1/2
              -translate-y-1/2
              translate-x-12
              w-12
              h-12
              rounded-full
              bg-yellow-400
              hover:bg-yellow-500
              shadow-xl
              flex
              items-center
              justify-center
              transition-all
              duration-300
              z-10
            "
          >
            <ChevronRight />
          </button>
        )}
      </div>

    </section>
  );
}