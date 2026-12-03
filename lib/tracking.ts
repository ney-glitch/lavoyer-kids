// Módulo de rastreamento padrão UC Site Kit (roda só no navegador).
// 1) guarda a origem da visita (UTMs, gclid, fbclid) na primeira chegada
// 2) em cada conversão: empurra o evento no dataLayer (GTM -> GA4, Google Ads, Meta Pixel)
//    e grava o lead no Supabase (public.site_leads) via RPC pública registrar_lead_site
import { site } from "@/site.config";

const CHAVE = "uc_origem";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"] as const;

type Origem = Partial<Record<(typeof PARAMS)[number] | "referrer" | "landing", string>>;
export type Evento = "whatsapp_click" | "form_submit" | "call_click";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function capturarOrigem() {
  try {
    const url = new URL(window.location.href);
    const atual: Origem = {};
    for (const p of PARAMS) {
      const v = url.searchParams.get(p);
      if (v) atual[p] = v.slice(0, 300);
    }
    const salvo: Origem = JSON.parse(localStorage.getItem(CHAVE) || "{}");
    // Nova visita paga sobrescreve; visita direta mantém a origem anterior.
    if (Object.keys(atual).length > 0 || !salvo.landing) {
      const novo: Origem = { ...atual, landing: url.pathname };
      if (document.referrer && !document.referrer.startsWith(url.origin)) novo.referrer = document.referrer.slice(0, 500);
      localStorage.setItem(CHAVE, JSON.stringify(novo));
    }
  } catch {
    /* navegação privada ou storage bloqueado: segue sem origem */
  }
}

function lerOrigem(): Origem {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) || "{}");
  } catch {
    return {};
  }
}

function cookie(nome: string) {
  return document.cookie.split("; ").find((c) => c.startsWith(nome + "="))?.split("=")[1];
}

function novoId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function registrarConversao(evento: Evento, extra: Record<string, string> = {}) {
  const eventId = novoId();
  const origem = lerOrigem();

  const { nome, ...resto } = extra;

  // Dados pessoais (nome) nunca vão para o dataLayer: as políticas do Google proíbem PII no GA4/Ads.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, event_id: eventId, pagina: window.location.pathname, ...resto });
  const corpo = {
    p_site_slug: site.slug,
    p_evento: evento,
    p_event_id: eventId,
    p_dados: {
      ...origem,
      pagina: window.location.pathname,
      fbp: cookie("_fbp"),
      fbc: cookie("_fbc"),
      nome,
      extra: resto,
    },
  };

  try {
    fetch(`${site.rastreamento.supabaseUrl}/rest/v1/rpc/registrar_lead_site`, {
      method: "POST",
      keepalive: true, // garante o envio mesmo com a aba indo para o WhatsApp
      headers: { "Content-Type": "application/json", apikey: site.rastreamento.supabaseChavePublica },
      body: JSON.stringify(corpo),
    }).catch(() => {});
  } catch {
    /* nunca bloquear o clique por causa do registro */
  }
  return eventId;
}

export function linkWhatsApp(numero: string, mensagem: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
