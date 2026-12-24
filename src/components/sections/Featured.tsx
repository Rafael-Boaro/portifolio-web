import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Layers, Target, TrendingUp } from "lucide-react";
import { featuredProjects } from "../../data/portfolioData";
import { Section } from "../ui/Section";
import { SocialIcon } from "../ui/SocialIcon";

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Featured: React.FC = () => {
  return (
    <Section id="destaques" title="Cases em destaque">
      <p className="-mt-6 mb-8 max-w-2xl text-sm leading-relaxed text-[#5C544B] sm:text-base">
        Os projetos mais fortes em Dados, IA e Automação — explicados de forma
        direta, com o problema real, o que foi entregue e o resultado medido.
      </p>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        variants={staggerContainer}
        className="grid gap-7 md:grid-cols-2"
      >
        {featuredProjects.map((project) => (
          <motion.article
            key={project.slug}
            variants={cardVariant}
            className="flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] p-6 shadow-[0_2px_14px_-6px_rgba(43,38,32,0.07)] transition-colors duration-200 hover:border-[#B08D4C] sm:p-7"
          >
            <div>
              <p className="font-mono text-xs font-medium text-[#8A6A2F]">
                {project.tag}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[#2B2620] sm:text-2xl">
                {project.title}
              </h3>

              <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#8A6A2F]">
                    <Target
                      className="h-3.5 w-3.5 text-[#B08D4C]"
                      aria-hidden="true"
                    />
                    <span>Problema</span>
                  </dt>
                  <dd className="mt-1 text-[#2B2620]">{project.problem}</dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#8A6A2F]">
                    <Layers
                      className="h-3.5 w-3.5 text-[#B08D4C]"
                      aria-hidden="true"
                    />
                    <span>O que eu fiz</span>
                  </dt>
                  <dd className="mt-1 text-[#4A433B]">{project.solution}</dd>
                </div>

                <div className="rounded-lg border border-[#E3D7C3] border-l-2 border-l-[#B08D4C] bg-[#F5EFE3] px-4 py-3">
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#8A6A2F]">
                    <TrendingUp
                      className="h-3.5 w-3.5 text-[#B08D4C]"
                      aria-hidden="true"
                    />
                    <span>Resultado</span>
                  </dt>
                  <dd className="mt-1 text-[#2B2620]">{project.result}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E5DDD0] bg-[#FAF6EF] px-2.5 py-0.5 font-mono text-[11px] text-[#5C544B]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#EFE8DC] pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2B2620] px-3.5 py-1.5 text-sm font-medium text-[#FAF6EF] transition-colors duration-200 hover:bg-[#3F382F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.liveLabel ?? "Ver ao vivo"}</span>
                  </a>
                )}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#5C544B] transition-colors duration-200 hover:text-[#8A6A2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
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
