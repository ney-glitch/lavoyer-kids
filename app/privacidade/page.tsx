import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `Política de privacidade | ${site.nomeCompleto}`,
  alternates: { canonical: "/privacidade" },
  robots: { index: false },
};

export default function Privacidade() {
  return (
    <main className="legal">
      <Link href="/">Voltar ao site</Link>
      <h1>Política de privacidade</h1>
      <p>
        Este site é da {site.nomeCompleto}, modalidade infantil da rede {site.rede}. Aqui explicamos quais dados coletamos e para que servem, conforme
        a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>
      <h2>O que coletamos</h2>
      <p>
        Quando você toca para agendar uma aula experimental, registramos a unidade escolhida e a origem da visita, como o
        anúncio ou a página por onde você chegou. A conversa continua no WhatsApp da unidade, que tem a própria política
        de privacidade.
      </p>
      <p>
        Usamos cookies de medição e publicidade (Google e Meta) para saber quais anúncios trazem agendamentos e para
        mostrar nossos anúncios a pessoas com interesse parecido.
      </p>
      <p>Não pedimos nem registramos neste site nenhum dado da criança: o agendamento é feito pelo responsável, no WhatsApp.</p>
      <h2>Para que usamos</h2>
      <p>
        Para responder seu agendamento e melhorar nossos anúncios. Não vendemos seus dados. Eles são tratados pela nossa
        agência de marketing, a Universo Criativo, somente para essas finalidades.
      </p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados pelo WhatsApp da sua unidade.</p>
    </main>
  );
}
