import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Layers, Target, TrendingUp } from "lucide-react";
import { categories, allProjects } from "../../data/portfolioData";
import { ProjectCategory } from "../../types";
import { Section } from "../ui/Section";
import { SocialIcon } from "../ui/SocialIcon";

const listStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const cardFade = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export const AllProjects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Todos");

  const visibleProjects =
    activeCategory === "Todos"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <Section id="cases" title="Todos os cases de Dados, IA e Automação">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-4">
        <p className="font-mono text-xs text-[#635A50]">
          Exibindo {visibleProjects.length} de {allProjects.length} cases
          (ordenados do mais forte primeiro)
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`relative pb-2 font-mono text-xs transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] ${
                activeCategory === category
                  ? "font-medium text-[#2B2620]"
                  : "text-[#635A50] hover:text-[#2B2620]"
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.span
                  layoutId="category-underline"
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-[#B08D4C]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={activeCategory}
        initial="hidden"
        animate="show"
        variants={listStagger}
        className="mt-7 grid gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.slug}
            variants={cardFade}
            className="flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] p-6 shadow-[0_1px_10px_-4px_rgba(43,38,32,0.05)] transition-colors duration-200 hover:border-[#B08D4C]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[#635A50]">
                  <span className="text-[#7A5B22]">
                    #{String(index + 1).padStart(2, "0")}
                  </span>{" "}
                  • {project.category}
                </span>
                <span className="rounded-md border border-[#E5DDD0] bg-[#F5EFE3] px-2.5 py-0.5 font-mono text-[10px] text-[#524A42]">
                  {project.tag}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#2B2620] sm:text-xl">
                {project.title}
              </h3>

              <dl className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
                <div>
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#524A42]">
                    <Target
                      className="h-3 w-3 text-[#9C7A3B]"
                      aria-hidden="true"
                    />
                    <span>Problema:</span>
                  </dt>{" "}
                  <dd className="inline text-[#2B2620]">{project.problem}</dd>
                </div>

                <div>
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#524A42]">
                    <Layers
                      className="h-3 w-3 text-[#9C7A3B]"
                      aria-hidden="true"
                    />
                    <span>O que eu fiz:</span>
                  </dt>{" "}
                  <dd className="inline text-[#524A42]">{project.solution}</dd>
                </div>

                <div className="rounded-lg border border-[#E3D7C3] border-l-2 border-l-[#B08D4C] bg-[#F5EFE3] px-3.5 py-2.5">
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#7A5B22]">
                    <TrendingUp
                      className="h-3 w-3 text-[#9C7A3B]"
                      aria-hidden="true"
                    />
                    <span>Resultado:</span>
                  </dt>{" "}
                  <dd className="inline text-[#2B2620]">{project.result}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E5DDD0] bg-[#FAF6EF] px-2 py-0.5 font-mono text-[11px] text-[#524A42]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#EFE8DC] pt-3.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2B2620] underline-offset-4 transition-colors duration-200 hover:text-[#7A5B22] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] sm:text-sm"
                  >
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#9C7A3B]"
                      aria-hidden="true"
                    />
                    <span>{project.liveLabel ?? "Ver ao vivo"}</span>
                  </a>
                )}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#524A42] transition-colors duration-200 hover:text-[#7A5B22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C] sm:text-sm"
                >
                  <SocialIcon name="github" className="h-3.5 w-3.5" />
                  <span>Repositório</span>
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
};
