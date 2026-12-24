import React, { useState, useEffect } from "react";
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
  const [progress, setProgress] = useState<number>(0);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = (): void => {
      const h = document.documentElement;
      const height = h.scrollHeight - h.clientHeight;
      setProgress(height > 0 ? (h.scrollTop / height) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DDD0] bg-[#FAF6EF]">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a
          href="#topo"
          className="flex items-center gap-2.5 font-display text-lg font-medium tracking-tight text-[#2B2620] transition-colors duration-200 hover:text-[#8A6A2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#B08D4C]"
            aria-hidden="true"
          />
          <span>Rafael Boaro</span>
        </a>

        <ul className="hidden gap-7 text-sm md:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative pb-1 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] ${
                  active === id
                    ? "font-medium text-[#2B2620]"
                    : "text-[#5C544B] hover:text-[#2B2620]"
                }`}
              >
                {label}
                {active === id && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#B08D4C]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="rounded-lg p-2 text-[#5C544B] transition-colors duration-200 hover:bg-[#F4EDE1] hover:text-[#2B2620] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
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
      </nav>

      {open && (
        <div className="border-t border-[#E5DDD0] bg-[#FFFDF9] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-3 text-sm">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-1 transition-colors ${
                    active === id
                      ? "font-medium text-[#8A6A2F]"
                      : "text-[#5C544B] hover:text-[#2B2620]"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className="h-[2px] bg-[#B08D4C] transition-all duration-200"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </header>
  );
};
