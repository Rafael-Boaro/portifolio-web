import React from "react";
import { bootLines } from "../../data/portfolioData";

export const BootPanel: React.FC = () => {
  return (
    <aside
      aria-label="Resumo rápido de resultados"
      className="w-full max-w-md rounded-xl border border-[#E5DDD0] border-t-2 border-t-[#B08D4C] bg-[#FFFDF9] p-6 shadow-[0_2px_16px_-6px_rgba(43,38,32,0.08)]"
    >
      <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-3.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#8A6A2F]">
          Destaques em números
        </span>
        <span className="text-xs text-[#786F65]">Leitura em 10s</span>
      </div>

      <ol className="mt-4 divide-y divide-[#EFE8DC]">
        {bootLines.map((line) => (
          <li
            key={line.text}
            className="flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <span className="font-mono text-[11px] font-medium text-[#8A6A2F]">
              {line.prompt}
            </span>
            <span className={`text-sm leading-snug ${line.className}`}>
              {line.text}
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
};
