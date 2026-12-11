import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "../effects/navbar/TubelightNavbar";
import ThemeSwitch from "@/components/ui/ThemeSwitch";

export default function Header() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const applyTheme = (nextIsDark) => {
    document.documentElement.classList.toggle("dark", nextIsDark);
    setDark(nextIsDark);
  };

  // mostra a navbar só enquanto o hero estiver na tela
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInHero(entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { name: "Início", href: "#inicio" },
    { name: "Serviços", href: "#servicos" },
    { name: "Planos", href: "#planos" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <>
      {/* botão de tema: fixo, acompanha a página inteira */}
      <div className="fixed top-4 right-6 z-[60]">
        <ThemeSwitch isDark={dark} onToggle={applyTheme} />
      </div>

      {/* header: só no hero, rola junto com a página */}
      <header className="absolute top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <img
            src={`${import.meta.env.BASE_URL}logo-JD.PNG`}
            alt="Academia JD"
            className="h-12 w-auto"
          />

          {/* mr-12 deixa espaço pro botão de tema fixo no mobile */}
          <div className="md:hidden mr-12">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black text-white p-6 flex flex-col gap-4"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}

        {/* navbar tubelight: só desktop, só no hero */}
        <AnimatePresence>
          {inHero && (
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <NavBar items={navItems} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}