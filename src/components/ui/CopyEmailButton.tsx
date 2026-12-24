import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export const CopyEmailButton: React.FC<CopyEmailButtonProps> = ({ email }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Falha silenciosa caso o clipboard não esteja disponível
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copiar email para a área de transferência"
      title="Copiar email"
      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4C6B0] bg-[#FFFDF9] text-[#524A42] transition-colors duration-200 hover:border-[#B08D4C] hover:text-[#7A5B22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4C]"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#7A5B22]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
};
