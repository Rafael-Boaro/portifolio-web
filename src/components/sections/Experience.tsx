import React from "react";
import { motion } from "framer-motion";
import { Section } from "../ui/Section";

export const Experience: React.FC = () => {
  return (
    <Section id="experiencia" title="Experiência profissional">
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/30 backdrop-blur-2xl"
      >
        <span
          className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-400 via-indigo-400 to-fuchsia-500"
          aria-hidden="true"
        />
        <div className="p-6 pl-8 sm:p-8 sm:pl-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-sky-300">
              julho de 2026 – atual
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
              remoto
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold text-slate-50 sm:text-2xl">
            Estagiário de Dados e IA
          </h3>
          <p className="mt-1 text-slate-400">Stringhini Varejo Inteligente</p>
          <ul className="mt-4 max-w-[68ch] space-y-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <span>
                Curadoria, validação e governança de Qualidade de Dados para
                modelos de Visão Computacional voltados ao reconhecimento de
                produtos no varejo para grandes multinacionais de bens de
                consumo na América Latina.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>
                Homologação de predições em imagens reais de loja, identificando
                falsos positivos, falsos negativos e cenários críticos de
                oclusão, iluminação e variações de embalagem para elevar a
                acurácia em produção.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
              <span>
                Estruturação de rotinas de QA e bases padronizadas de avaliação,
                garantindo consistência nos dados de treinamento e
                rastreabilidade ponta a ponta na evolução dos modelos.
              </span>
            </li>
          </ul>
        </div>
      </motion.article>
    </Section>
  );
};
