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
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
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
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <p className="font-mono text-xs text-slate-400">
          Exibindo {visibleProjects.length} de {allProjects.length} cases
          (ordenados do mais forte primeiro)
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`relative pb-2 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 ${
                activeCategory === category
                  ? "font-medium text-sky-300"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.span
                  layoutId="category-underline"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400"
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
        className="mt-6 grid gap-5 md:grid-cols-2"
      >
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.slug}
            variants={cardFade}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/35 p-5 backdrop-blur-xl transition-colors hover:border-sky-400/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-sky-300">
                  #{String(index + 1).padStart(2, "0")} • {project.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                  {project.tag}
                </span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold text-slate-50">
                {project.title}
              </h3>

              <dl className="mt-3 space-y-2.5 text-xs leading-relaxed sm:text-sm">
                <div>
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-rose-300">
                    <Target className="h-3 w-3" aria-hidden="true" />
                    <span>Problema:</span>
                  </dt>{" "}
                  <dd className="inline text-slate-300">{project.problem}</dd>
                </div>

                <div>
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    <span>O que eu fiz:</span>
                  </dt>{" "}
                  <dd className="inline text-slate-400">{project.solution}</dd>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2">
                  <dt className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    <span>Resultado:</span>
                  </dt>{" "}
                  <dd className="inline text-slate-100">{project.result}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition-colors hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 sm:text-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.liveLabel ?? "Ver ao vivo"}</span>
                  </a>
                )}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 sm:text-sm"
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
