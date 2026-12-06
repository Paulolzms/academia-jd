export default function ConveniosBento({ price = "R$ 85", logos = [] }) {
  const mask =
    "radial-gradient(ellipse 80% 50% at 100% 0%, #000 70%, transparent 110%)";

  return (
    <div className="mt-14 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4">

      {/* Destaque: preço */}
      <div className="md:col-span-3 md:row-span-2 bg-primary rounded-3xl p-10 flex flex-col justify-between overflow-hidden relative min-h-[280px]">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #000 0px, #000 1px, transparent 1px, transparent 10px)",
            WebkitMaskImage: mask,
            maskImage: mask,
          }}
        />

        <div className="relative">
          <span className="inline-block px-3 py-1 bg-black/10 rounded-full text-[10px] font-semibold text-black/60 uppercase tracking-widest mb-6">
            Convênios
          </span>
          <h3 className="font-heading text-7xl tracking-tight text-black">
            {price}
          </h3>
        </div>

        <p className="relative text-black/60 text-sm max-w-xs">
          Valor exclusivo para colaboradores das empresas conveniadas.
        </p>
      </div>

      {/* Parceiras */}
      <div className="md:col-span-3 bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-1">
            Empresas parceiras
          </p>
          <p className="text-3xl font-bold text-black dark:text-white">
            {logos.length}
          </p>
        </div>

        <div className="flex -space-x-3">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt=""
              className="size-10 rounded-full object-cover bg-white border-2 border-white dark:border-neutral-900"
            />
          ))}
        </div>
      </div>

      {/* Benefício */}
      <div className="md:col-span-3 bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-black/10 dark:border-white/10 flex items-center gap-4">
        <div className="size-10 text-xl rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 font-semibold">
          ★
        </div>
        <div>
          <p className="text-sm font-semibold text-black dark:text-white leading-none">
            Benefício exclusivo
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Para colaboradores das empresas conveniadas
          </p>
        </div>
      </div>

    </div>
  );
}