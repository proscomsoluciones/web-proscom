"use client";

import React, { useEffect, useState } from "react";
import { Check, Link as LinkIcon, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

const button =
  "inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-sm font-bold transition-colors";

// Lucide ya no incluye logos de marcas
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H7.5V14h2.7v8h3.3z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M6.9 21H3.2V9h3.7v12zM5 7.4a2.1 2.1 0 1 1 0-4.3 2.1 2.1 0 0 1 0 4.3zM21 21h-3.7v-5.8c0-1.4 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1V21H9.5V9H13v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.7 0 4.4 2.4 4.4 5.6V21z" />
  </svg>
);

/** Botones para compartir un artículo */
export const ShareButtons: React.FC<ShareButtonsProps> = ({ url, title }) => {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const id = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(id);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  const link = encodeURIComponent(url);
  const networks = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
      icon: <MessageCircle className="w-4 h-4" aria-hidden="true" />,
      color: "bg-[#128C7E] hover:bg-[#0E6F64]",
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${link}`,
      icon: <FacebookIcon />,
      color: "bg-[#1267D8] hover:bg-[#0D52AD]",
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
      icon: <LinkedinIcon />,
      color: "bg-[#0A66C2] hover:bg-[#084E96]",
    },
  ];

  return (
    <section aria-label="Compartir este artículo" className="mt-12 pt-8 border-t border-slate-200">
      <p className="text-base font-extrabold text-[#071A35]">¿Te sirvió? Compártelo</p>
      <div className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
        {networks.map((n) => (
          <a
            key={n.name}
            href={n.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Compartir en ${n.name}`}
            className={`${button} ${n.color} text-white`}
          >
            {n.icon} {n.name}
          </a>
        ))}
        <button
          type="button"
          onClick={copy}
          className={`${button} border border-slate-300 text-[#071A35] hover:border-[#1479D4]/50 hover:text-[#1373C9] cursor-pointer`}
        >
          {status === "copied" ? (
            <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <LinkIcon className="w-4 h-4" aria-hidden="true" />
          )}
          <span aria-live="polite">
            {status === "copied" ? "Enlace copiado" : status === "error" ? "No se pudo copiar" : "Copiar enlace"}
          </span>
        </button>
      </div>
    </section>
  );
};
