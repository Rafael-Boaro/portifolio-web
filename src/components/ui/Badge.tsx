import React from "react";
import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
}

const badgeVariants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export const Badge: React.FC<BadgeProps> = ({ children }) => {
  return (
    <motion.span
      variants={badgeVariants}
      className="inline-flex items-center rounded-lg border border-[#E5DDD0] bg-[#FAF6EF] px-3 py-1.5 text-xs font-medium text-[#524A42] transition-colors duration-200 hover:border-[#B08D4C] hover:text-[#2B2620]"
    >
      {children}
    </motion.span>
  );
};
