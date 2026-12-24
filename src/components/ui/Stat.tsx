import React from "react";
import { useCountUp } from "../../hooks/useCountUp";

interface StatProps {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export const Stat: React.FC<StatProps> = ({
  value,
  decimals = 0,
  suffix = "",
  label,
}) => {
  const display = useCountUp(value, decimals);

  return (
    <div>
      <p className="font-display text-3xl font-medium tracking-tight text-[#2B2620] sm:text-4xl">
        {display}
        {suffix}
      </p>
      <p className="mt-1 max-w-[18ch] text-xs leading-snug text-[#5C544B]">
        {label}
      </p>
    </div>
  );
};
