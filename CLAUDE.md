@AGENTS.md

# Site Lavoyer Kids, kids.lavoyer.com.br (padrão UC Site Kit, protocolo v5)

- Submarca da rede Lavoyer (`ney-glitch/lavoyer-site`): mesmo modelo de capa (abertura animada, headline sobre a foto, três cartões e unidades abrindo na própria capa), identidade própria em azul.
- A versão anterior, com abertura em painéis, está guardada no ramo `versao-paineis` (decisão do Ney em 07/12).
- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento)`, que empurra no dataLayer
  e grava em `public.site_leads` via RPC `registrar_lead_site`. Eventos: whatsapp_click, form_submit, call_click.
  Nunca disparar fbq/gtag direto no código: tudo passa pelo GTM.
- GTM e GA4 são os mesmos da rede (GTM-5X4VP3LQ, G-1ELY5ZQ38C). O site tem linha própria em `public.sites` com slug `lavoyer-kids`.
- Cada unidade tem WhatsApp próprio: o clique envia `unidade` (slug) no evento, e o GTM dispara o pixel da unidade.
- Fotos de crianças: só reais e com autorização de imagem das famílias. Fotos da sessão Kids de Porto Velho, enviadas pelo Ney em 04/12.
- O Kids tem seis níveis, conforme as placas oficiais (PDFs de 04/12). Cores das pulseiras ainda não informadas.
- A página de Brasília (outra conta do Vercel) não é linkada daqui.
- Segredos (token CAPI etc.) nunca entram no código: só variáveis da Vercel.
- Antes de publicar: `npm run build` e `npm run lint` sem erro, Lighthouse mobile 90+, testar o clique no WhatsApp de cada unidade.
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
