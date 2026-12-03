"use client";
import { useEffect, useState } from "react";

// Barra fixa do celular: aparece quando a abertura sai da tela e leva de volta ao painel de unidades.
export function BarraMobile({ alvo, painel, children }: { alvo: string; painel: string; children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el) return;
    const o = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { threshold: 0.05 });
    o.observe(el);
    return () => o.disconnect();
  }, [alvo]);
  return (
    <div className="barra-mobile-wrap" data-visivel={visivel}>
      <a
        href={`#${painel}`}
        className="barra-mobile"
        onClick={() => {
          window.dispatchEvent(new Event("abrir-painel"));
          document.getElementById(alvo)?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        {children}
      </a>
    </div>
  );
}
