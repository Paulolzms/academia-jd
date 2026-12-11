import AccordionGallery from "@/components/ui/AccordionGallery";

const GALLERY_ITEMS = [
  { image: `${import.meta.env.BASE_URL}gallery/pesos.jpeg`, label: "Estrutura completa" },
  { image: `${import.meta.env.BASE_URL}gallery/academia-1.jpg`, label: "Área de musculação" },
  { image: `${import.meta.env.BASE_URL}gallery/pesos.jpeg`, label: "Equipamentos modernos" },
  { image: `${import.meta.env.BASE_URL}gallery/academia-1.jpg`, label: "Treine com qualidade" },
  { image: `${import.meta.env.BASE_URL}gallery/pesos.jpeg`, label: "Academia JD" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="w-full bg-black px-6 py-20 md:px-10">
      <div className="mx-auto mb-10 max-w-7xl">
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.25em] text-yellow-500">
          Academia JD
        </p>
        <h2 className="font-heading text-4xl font-extrabold uppercase text-white md:text-5xl">
          Conheça nossa estrutura
        </h2>
        <p className="mt-4 max-w-2xl text-gray-400">
          Um espaço preparado para você treinar, evoluir e alcançar seus objetivos.
        </p>
      </div>

      <div className="mx-auto max-w-7xl">
        <AccordionGallery
          items={GALLERY_ITEMS}
          defaultIndex={0}
          accentColor="#eab308"
          overlayColor="#000000"
          textColor="#ffffff"
          expandRatio={0.52}
          trigger="hover"
        />
      </div>
    </section>
  );
}