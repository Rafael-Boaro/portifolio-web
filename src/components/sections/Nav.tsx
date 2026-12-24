import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileDown } from "lucide-react";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { SECTION_IDS } from "../../data/portfolioData";

const NAV_LINKS = [
  { id: "competencias", label: "Competências" },
  { id: "experiencia", label: "Experiência" },
  { id: "destaques", label: "Destaques" },
  { id: "cases", label: "Cases" },
  { id: "formacao", label: "Formação" },
];

export const Nav: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const active = useScrollSpy(SECTION_IDS);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = (): void => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);

      const h = document.documentElement;
      const height = h.scrollHeight - h.clientHeight;
      setProgress(height > 0 ? (h.scrollTop / height) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const showGlass = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 h-[60px] border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          showGlass ? "nav-glass-scrolled" : "nav-glass-top"
        }`}
      >
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex h-full max-w-5xl items-center justify-between gap-3 px-6"
        >
          <a
            href="#topo"
            className="flex shrink-0 items-center gap-2.5 font-display text-lg font-medium tracking-tight text-[#2B2620] transition-colors duration-200 hover:text-[#7A5B22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#B08D4C]"
              aria-hidden="true"
            />
            <span>Rafael Boaro</span>
          </a>

          <ul className="hidden items-center gap-7 text-sm md:flex">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = scrolled && active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative py-1.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] ${
                      isActive
                        ? "font-medium text-[#2B2620]"
                        : "text-[#2B2620]/85 hover:text-[#7A5B22]"
                    }`}
                  >
                    {label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#B08D4C] transition-transform duration-200 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/cv-rafael-boaro.pdf"
              download="CV-Rafael-Paolielo-Boaro.pdf"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2B2620] px-3.5 py-2 text-xs font-medium text-[#FAF6EF] transition-colors duration-200 hover:bg-[#3F382F] sm:px-4 sm:text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
            >
              <FileDown
                className="h-3.5 w-3.5 text-[#D8BE87]"
                aria-hidden="true"
              />
              <span>Baixar CV</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#2B2620] transition-colors duration-200 hover:bg-[#F5EFE3] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                {open ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        <div
          className={`pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-[#B08D4C] transition-opacity duration-200 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-menu"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
            className="nav-glass-drawer fixed inset-x-0 top-[60px] z-30 border-b border-[#E5DDD0] px-6 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map(({ id, label }) => {
                const isActive = scrolled && active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] ${
                        isActive
                          ? "bg-[#F5EFE3] font-medium text-[#2B2620]"
                          : "text-[#2B2620] hover:bg-[#F5EFE3]/80 hover:text-[#7A5B22]"
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#B08D4C]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Espaçador equivalente à altura da navbar fixa */}
      <div className="h-[60px]" aria-hidden="true" />
    </>
  );
};
