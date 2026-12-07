"use client";
import { useEffect } from "react";

// Efeitos de rolagem num só observador, sem biblioteca:
// [data-revela] surge do desfoque quando entra na tela; [data-acende] (degraus) acende ao passar do meio da tela;
// [data-carrossel] atualiza a barra de progresso. Só mexe em opacidade, posição e desfoque.
export function Animacoes() {
  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revelar = document.querySelectorAll("[data-revela]");
    const acender = document.querySelectorAll("[data-acende]");
    if (reduz || !("IntersectionObserver" in window)) {
      revelar.forEach((el) => el.classList.add("visivel"));
      acender.forEach((el) => el.classList.add("acesa"));
    } else {
      const marcar = (classe: string) =>
        new IntersectionObserver(
          (entradas, obs) =>
            entradas.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add(classe);
                obs.unobserve(e.target);
              }
            }),
          { rootMargin: classe === "acesa" ? "0px 0px -38% 0px" : "0px 0px -10% 0px" },
        );
      const o1 = marcar("visivel");
      const o2 = marcar("acesa");
      revelar.forEach((el) => o1.observe(el));
      acender.forEach((el) => o2.observe(el));
    }

    const trilhos = document.querySelectorAll<HTMLElement>("[data-carrossel]");
    const ouvintes: [HTMLElement, () => void][] = [];
    trilhos.forEach((t) => {
      const atualizar = () => {
        const max = t.scrollWidth - t.clientWidth;
        const visivel = t.clientWidth / t.scrollWidth;
        t.parentElement?.style.setProperty("--progresso", String(max > 0 ? visivel + (1 - visivel) * (t.scrollLeft / max) : 1));
      };
      atualizar();
      t.addEventListener("scroll", atualizar, { passive: true });
      ouvintes.push([t, atualizar]);
    });
    return () => ouvintes.forEach(([t, f]) => t.removeEventListener("scroll", f));
  }, []);
  return null;
}
