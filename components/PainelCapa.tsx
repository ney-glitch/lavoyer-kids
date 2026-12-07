"use client";
import { useEffect } from "react";

// A capa funciona como palco, igual à versão em painéis: "Agendar" troca o conteúdo da própria capa
// pela lista de unidades, sem levar para baixo na página. O painel aberto fica no endereço (#agendar).
type Painel = "inicio" | "unidades";

function aplicar(p: Painel) {
  const capa = document.getElementById("capa");
  if (!capa) return;
  document.documentElement.classList.add("sem-intro"); // ao voltar, os cartões entram sem esperar a abertura
  capa.dataset.painel = p;
}

export function abrirUnidades() {
  if (window.location.hash !== "#agendar") history.pushState(null, "", "#agendar");
  aplicar("unidades");
  const capa = document.getElementById("capa");
  if (capa && capa.getBoundingClientRect().top < -40) window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(() => document.getElementById("painel-unidades")?.focus({ preventScroll: true }));
}

export function voltarInicio() {
  history.pushState(null, "", window.location.pathname);
  aplicar("inicio");
}

export function ControlePainel() {
  useEffect(() => {
    const sync = () => aplicar(window.location.hash === "#agendar" ? "unidades" : "inicio");
    if (window.location.hash === "#agendar") sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  return null;
}

// Link que abre o painel de unidades na capa. Mantém o href #agendar para funcionar mesmo antes do JS carregar.
export function AbrirUnidades({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#agendar"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        abrirUnidades();
      }}
    >
      {children}
    </a>
  );
}

export function Voltar({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={voltarInicio}>
      <span aria-hidden="true">←</span> {children}
    </button>
  );
}
