"use client";
import { linkWhatsApp, registrarConversao } from "@/lib/tracking";

type Props = {
  children: React.ReactNode;
  className?: string;
  local: string; // onde o botão está (card, rodapé): vira parâmetro do evento
  numero: string;
  mensagem: string;
  unidade: string; // slug da unidade: o GTM usa para disparar o pixel certo
};

export function BotaoWhatsApp({ children, className, local, numero, mensagem, unidade }: Props) {
  return (
    <a
      href={linkWhatsApp(numero, mensagem)}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => registrarConversao("whatsapp_click", { local, unidade })}
    >
      {children}
    </a>
  );
}
