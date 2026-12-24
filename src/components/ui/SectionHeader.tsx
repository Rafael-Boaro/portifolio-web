import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
}

const headerVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={headerVariants}
      className="mb-12"
    >
      <div className="flex items-center gap-4">
        <span
          className="h-px w-8 shrink-0 bg-[#B08D4C]"
          aria-hidden="true"
        />
        <h2 className="font-display text-2xl font-medium tracking-tight text-[#2B2620] sm:text-[2rem]">
          {title}
        </h2>
        <span
          className="h-px flex-1 bg-[#B08D4C]/35"
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
};
