import React from "react";
import { motion } from "framer-motion";
import { skills } from "../../data/portfolioData";
import { Section } from "../ui/Section";
import { Badge } from "../ui/Badge";

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const tightStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } },
};

export const Skills: React.FC = () => {
  return (
    <Section id="competencias" title="Competências">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="grid gap-6 md:grid-cols-2"
      >
        {skills.map((skillGroup) => (
          <motion.div
            key={skillGroup.group}
            variants={fadeUpVariant}
            className="rounded-xl border border-[#E5DDD0] bg-[#FFFDF9] p-6 shadow-[0_1px_10px_-4px_rgba(43,38,32,0.06)]"
          >
            <h3 className="mb-4 border-b border-[#EFE8DC] pb-3 font-display text-lg font-medium text-[#2B2620]">
              {skillGroup.group}
            </h3>
            <motion.div variants={tightStagger} className="flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
