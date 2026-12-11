import LogoLoop from "../effects/logo-loop/LogoLoop";
import ConveniosBento from "@/components/ConveniosBento";

import vale from "../assets/convenios/acerlormittal.jpg";
import belgo from "../assets/convenios/aguafc.jpg";
import cemig from "../assets/convenios/alcateia.jpg";
import prefeitura from "../assets/convenios/cvf.png";
import arcelor from "../assets/convenios/rd.jpg";

const logos = [
  vale,
  belgo,
  cemig,
  prefeitura,
  arcelor,
];

export default function Convenios() {
  return (
    <section
      id="convenios"
      className="
        py-24
        px-6
        bg-gray-100
        dark:bg-neutral-800
      "
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <h2 className="
            text-5xl
            font-heading
            tracking-wide
            font-bold
            text-black
            dark:text-white
          ">
            NOSSOS{" "}
            <span className="text-primary">
              CONVÊNIOS
            </span>
          </h2>

          <p className="
            mt-5
            text-lg
            text-gray-600
            dark:text-gray-400
          ">
            Empresas parceiras que oferecem benefícios
            exclusivos aos seus colaboradores.
          </p>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-black/10
            dark:border-white/10
            bg-white
            dark:bg-neutral-900
            shadow-xl
            p-10
          "
        >
          <LogoLoop
            logos={logos}
            speed={80}
            logoHeight={65}
          />
        </div>

        <ConveniosBento price="R$ 85" logos={logos} />

      </div>
    </section>
  );
}