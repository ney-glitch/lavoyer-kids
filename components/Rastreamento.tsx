"use client";
import { useEffect } from "react";
import { capturarOrigem } from "@/lib/tracking";

// Guarda a origem da visita assim que a página abre.
export function Rastreamento() {
  useEffect(() => {
    capturarOrigem();
  }, []);
  return null;
}
