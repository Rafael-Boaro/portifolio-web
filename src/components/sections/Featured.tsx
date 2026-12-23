import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Layers, Target, TrendingUp } from "lucide-react";
import { featuredProjects } from "../../data/portfolioData";
import { Section } from "../ui/Section";
import { SocialIcon } from "../ui/SocialIcon";

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Featured: React.FC = () => {
  return (
    <Section id="destaques" title="Cases em destaque">
      <p className="-mt-4 mb-6 max-w-2xl text-sm text-slate-400">
        Resumo executivo dos projetos mais fortes em Dados, IA e Automação —
        problema real, solução aplicada e resultado verificável em leitura rápida.
      </p>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid gap-6 md:grid-cols-2"
      >
        {featuredProjects.map((project) => (
          <motion.article
            key={project.slug}
            variants={cardVariant}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-2xl transition-[box-shadow,border-color] duration-300 hover:border-sky-400/60 hover:shadow-[0_0_55px_-12px_rgba(129,140,248,0.6)]"
          >
            <span
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />

            <div>
              <p className="font-mono text-xs font-medium text-sky-300">
                {project.tag}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-slate-50">
                {project.title}
              </h3>

              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-rose-300">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Problema</span>
                  </dt>
                  <dd className="mt-1 text-slate-300">{project.problem}</dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-sky-300">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>O que eu fiz</span>
                  </dt>
                  <dd className="mt-1 text-slate-400">{project.solution}</dd>
                </div>

                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-2.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resultado</span>
                  </dt>
                  <dd className="mt-1 text-slate-100">{project.result}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3.5 py-1.5 text-sm font-medium text-sky-300 transition-colors hover:bg-sky-400/25 hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{project.liveLabel ?? "Ver ao vivo"}</span>
                  </a>
                )}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <SocialIcon name="github" className="h-4 w-4" />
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
