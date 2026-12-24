import React from "react";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";
import { contacts, allProjects } from "../../data/portfolioData";
import { Stat } from "../ui/Stat";
import { SocialIcon } from "../ui/SocialIcon";
import { BootPanel } from "./BootPanel";

export const Hero: React.FC = () => {
  return (
    <section
      id="topo"
      className="mx-auto w-full max-w-5xl px-6 pb-20 pt-10 sm:pb-28 sm:pt-16 md:pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8 md:gap-10"
      >
        <img
          src="/foto-rafael-boaro.webp"
          alt="Rafael Paolielo Boaro"
          width={172}
          height={172}
          className="h-[120px] w-[120px] shrink-0 rounded-full border-2 border-[#D4C6B0] object-cover shadow-[0_8px_24px_-10px_rgba(43,38,32,0.18)] sm:h-[160px] sm:w-[160px] md:h-[172px] md:w-[172px]"
        />
        <div className="min-w-0">
          <h1 className="font-display text-4xl font-medium leading-[1.06] tracking-tight text-[#2B2620] sm:text-5xl md:text-[3.35rem]">
            Rafael Paolielo Boaro
          </h1>
          <p className="mt-3 text-base leading-snug text-[#524A42] sm:text-lg">
            Engenheiro de Dados Júnior
            <span className="mx-2 text-[#B08D4C]" aria-hidden="true">
              |
            </span>
            Dados, IA &amp; Automação
            <span className="mx-2 text-[#B08D4C]" aria-hidden="true">
              |
            </span>
            Python &amp; SQL
          </p>
        </div>
      </motion.div>

      <div className="mt-8 grid items-start gap-10 sm:mt-10 md:mt-12 md:grid-cols-[1.15fr_0.95fr] md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-[54ch] text-base leading-relaxed text-[#524A42]">
            Estudante de ADS e Estagiário de Dados e IA na Stringhini Varejo
            Inteligente, atuando em qualidade de dados e visão computacional.
            Experiência prática em organização de dados, bancos SQL,
            inteligência artificial aplicada e automações confiáveis.
          </p>

          <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-5 border-y border-[#E5DDD0] py-5">
            <Stat
              value={allProjects.length}
              label="Cases de Dados, IA e Automação"
            />
            <div className="sm:border-l sm:border-[#E5DDD0] sm:pl-10">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-[#B08D4C]"
                  aria-hidden="true"
                />
                <p className="font-display text-base font-medium text-[#2B2620]">
                  Estágio ativo
                </p>
              </div>
              <p className="mt-1 max-w-[26ch] text-xs leading-snug text-[#524A42]">
                Dados, IA e Visão Computacional na Stringhini Varejo Inteligente
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#destaques"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2B2620] px-5 py-2.5 text-sm font-medium text-[#FAF6EF] transition-colors duration-200 hover:bg-[#3F382F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
            >
              Ver cases
            </a>
            <a
              href="/cv-rafael-boaro.pdf"
              download="CV-Rafael-Paolielo-Boaro.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4C6B0] bg-[#FFFDF9] px-5 py-2.5 text-sm font-medium text-[#2B2620] transition-colors duration-200 hover:border-[#B08D4C] hover:bg-[#F5EFE3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
            >
              <FileDown
                className="h-4 w-4 text-[#9C7A3B]"
                aria-hidden="true"
              />
              <span>Baixar CV</span>
            </a>
            <div className="flex items-center gap-2.5 sm:ml-1">
              {contacts.map((contact) => (
                <a
                  key={contact.id}
                  href={contact.href}
                  target={contact.id === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={contact.label}
                  title={contact.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FFFDF9] text-[#524A42] transition-colors duration-200 hover:border-[#B08D4C] hover:text-[#7A5B22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
                >
                  <SocialIcon name={contact.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex md:justify-end"
        >
          <BootPanel />
        </motion.div>
      </div>
    </section>
  );
};
