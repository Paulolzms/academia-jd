import { Dumbbell, HeartPulse, Flame, Users2 } from "lucide-react";
import StackingCards, { StackingCardItem } from "@/effects/Cards/StackingCards";

const services = [
  {
    bgClass: "bg-gradient-to-br from-neutral-900 to-black border border-yellow-500/30",
    icon: <Dumbbell size={32} className="text-yellow-500" />,
    title: "MUSCULAÇÃO",
    description: "Equipamentos modernos para ganho de força e hipertrofia.",
    image: `${import.meta.env.BASE_URL}pesos.jpeg`,
  },
  {
    bgClass: "bg-gradient-to-br from-neutral-900 to-black border border-red-500/30",
    icon: <HeartPulse size={32} className="text-red-500" />,
    title: "CARDIO",
    description: "Esteiras, bikes e elípticos para melhorar seu condicionamento.",
    image: `${import.meta.env.BASE_URL}pesos.jpeg`,
  },
  {
    bgClass: "bg-gradient-to-br from-neutral-900 to-black border border-yellow-500/30",
    icon: <Flame size={32} className="text-yellow-500" />,
    title: "HIIT / FUNCIONAL",
    description: "Treinos intensos para emagrecimento e performance.",
    image: `${import.meta.env.BASE_URL}pesos.jpeg`,
  },
  {
    bgClass: "bg-gradient-to-br from-neutral-900 to-black border border-red-500/30",
    icon: <Users2 size={32} className="text-red-500" />,
    title: "PERSONAL TRAINER",
    description: "Acompanhamento individualizado para acelerar seus resultados.",
    image: `${import.meta.env.BASE_URL}pesos.jpeg`,
  },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="relative bg-gray-100 dark:bg-neutral-950">

      {/* título normal, rola junto com a página */}
      <div className="text-center px-6 pt-20 pb-10">
        <h2 className="font-heading tracking-wide leading-tight text-4xl lg:text-5xl font-bold mb-4 text-black dark:text-white">
          MUITO MAIS <span className="text-yellow-500">QUE UMA ACADEMIA!</span>
        </h2>
        <p className="font-sans text-lg text-black dark:text-white/70 max-w-xl mx-auto">
          Ambiente e profissionais preparados para ajudar você a alcançar seus objetivos.
        </p>
      </div>

      <StackingCards totalCards={services.length} className="flex flex-col gap-8 pb-[20vh]">
        {services.map(({ bgClass, icon, title, description, image }, index) => (
          <StackingCardItem key={index} index={index} heightClass="h-[70vh]">
            <div
              className={`
                ${bgClass}
                grid grid-cols-1 content-start gap-4
                sm:grid-cols-[1fr_16rem] sm:items-center sm:gap-6
                w-[90%] sm:w-[80%] max-w-xl mx-auto
                rounded-3xl p-5 sm:p-6
                h-[380px] sm:h-[300px]
                overflow-hidden
                shadow-2xl
              `}
            >
              <div className="min-w-0">
                <div className="mb-3">{icon}</div>
                <h3 className="font-heading tracking-wide text-xl text-white mb-2">{title}</h3>
                <p className="text-white/60 text-sm">{description}</p>
              </div>

              <div className="h-36 w-full overflow-hidden rounded-2xl sm:h-52">
                <img src={image} alt={title} className="h-full w-full object-cover" />
              </div>
            </div>
          </StackingCardItem>
        ))}
      </StackingCards>

    </section>
  );
}