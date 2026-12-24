import React from "react";
import { motion } from "framer-motion";
import { Section } from "../ui/Section";

export const Experience: React.FC = () => {
  return (
    <Section id="experiencia" title="Experiência profissional">
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] shadow-[0_2px_14px_-6px_rgba(43,38,32,0.07)]"
      >
        <span
          className="absolute inset-y-0 left-0 w-[3px] bg-[#B08D4C]"
          aria-hidden="true"
        />
        <div className="p-6 pl-7 sm:p-8 sm:pl-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-medium text-[#8A6A2F]">
              julho de 2026 – atual
            </span>
            <span className="rounded-md border border-[#E5DDD0] bg-[#F4EDE1] px-2.5 py-0.5 font-mono text-[11px] text-[#5C544B]">
              remoto
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-medium text-[#2B2620] sm:text-2xl">
            Estagiário de Dados e IA
          </h3>
          <p className="mt-1 text-sm font-medium text-[#5C544B]">
            Stringhini Varejo Inteligente
          </p>
          <ul className="mt-5 max-w-[68ch] space-y-3 text-sm leading-relaxed text-[#4A433B] sm:text-base">
            <li className="flex items-start gap-3">
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B08D4C]"
                aria-hidden="true"
              />
              <span>
                Curadoria, validação e governança de Data Quality para modelos
                de Visão Computacional aplicados ao reconhecimento de produtos
                no varejo para grandes multinacionais de bens de consumo no
                Brasil e América Latina.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B08D4C]"
                aria-hidden="true"
              />
              <span>
                Homologação de predições e análise de erros em imagens reais de
                loja, mapeando falsos positivos, falsos negativos e edge cases
                de oclusão, iluminação e variações de embalagem para elevar a
                acurácia em produção.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B08D4C]"
                aria-hidden="true"
              />
              <span>
                Estruturação de rotinas de QA e Golden Evaluation Sets
                padronizados, garantindo consistência das bases de treinamento e
                rastreabilidade ponta a ponta.
              </span>
            </li>
          </ul>
        </div>
      </motion.article>
    </Section>
  );
};
