import React from "react";
import { CopyEmailButton } from "../ui/CopyEmailButton";

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E5DDD0] bg-[#F5EFE3]/60 px-6 py-12 text-center">
      <p className="font-display text-lg text-[#2B2620]">
        Vamos conversar sobre dados, IA ou automação?
      </p>
      <div className="mt-3 inline-flex items-center gap-2.5">
        <a
          href="mailto:rafaelboaro7@gmail.com"
          className="font-mono text-sm font-medium text-[#8A6A2F] underline-offset-4 transition-colors duration-200 hover:text-[#2B2620] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
        >
          rafaelboaro7@gmail.com
        </a>
        <CopyEmailButton email="rafaelboaro7@gmail.com" />
      </div>
      <p className="mt-7 text-xs text-[#786F65]">
        © {CURRENT_YEAR} Rafael Paolielo Boaro
      </p>
    </footer>
  );
};
