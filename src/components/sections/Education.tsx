import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { education, certs, CERTIFICATIONS_URL } from "../../data/portfolioData";
import { Section } from "../ui/Section";

const containerVariant = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export const Education: React.FC = () => {
  return (
    <Section id="formacao" title="Formação e certificações">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-4 font-display text-lg font-medium text-[#2B2620]">
            Formação acadêmica
          </h3>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariant}
            className="space-y-4"
          >
            {education.map((item) => (
              <motion.article
                key={item.title}
                variants={itemVariant}
                className="rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] p-5 shadow-[0_1px_8px_-3px_rgba(43,38,32,0.05)] transition-colors duration-200 hover:border-[#B08D4C]"
              >
                <p className="font-mono text-xs font-medium text-[#7A5B22]">
                  {item.period}
                </p>
                <h4 className="mt-1.5 font-display text-lg font-medium text-[#2B2620]">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm text-[#524A42]">{item.school}</p>
              </motion.article>
            ))}

            <motion.article
              variants={itemVariant}
              className="rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] p-5 shadow-[0_1px_8px_-3px_rgba(43,38,32,0.05)] transition-colors duration-200 hover:border-[#B08D4C]"
            >
              <p className="font-mono text-xs font-medium text-[#7A5B22]">
                Idiomas
              </p>
              <p className="mt-1.5 text-sm text-[#524A42]">
                <strong className="font-medium text-[#2B2620]">Inglês:</strong>{" "}
                Intermediário Técnico{" "}
                <span className="mx-2 text-[#B08D4C]">|</span>
                <strong className="font-medium text-[#2B2620]">Espanhol:</strong>{" "}
                Intermediário
              </p>
            </motion.article>
          </motion.div>
        </div>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-medium text-[#2B2620]">
              Certificações estratégicas
            </h3>
            <a
              href={CERTIFICATIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#524A42] transition-colors duration-200 hover:text-[#7A5B22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
            >
              <span>Ver credenciais</span>
              <ExternalLink
                className="h-3.5 w-3.5 text-[#9C7A3B]"
                aria-hidden="true"
              />
            </a>
          </div>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariant}
            className="space-y-2.5"
          >
            {certs.map((cert) => (
              <motion.li
                key={cert}
                variants={itemVariant}
                className="flex items-start gap-3 rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] px-4 py-3.5 transition-colors duration-200 hover:border-[#B08D4C]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B08D4C]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#524A42]">
                  {cert}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  );
};
