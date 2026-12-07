import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { site } from "@/site.config";
import { Rastreamento } from "@/components/Rastreamento";
import "./globals.css";

// Fontes servidas pelo próprio site: Saira (títulos) e Raleway (texto), licença OFL, as mesmas da rede Lavoyer
const titulos = localFont({ src: "./fonts/saira.woff2", variable: "--fonte-titulo", display: "swap", weight: "100 900" });
const texto = localFont({ src: "./fonts/raleway.woff2", variable: "--fonte-texto", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.titulo,
  description: site.seo.descricao,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seo.titulo,
    description: site.seo.descricao,
    images: [{ url: site.seo.imagem, width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
    siteName: site.nomeCompleto,
  },
};

export const viewport: Viewport = { themeColor: "#1F66BD" };

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nomeCompleto,
  url: site.url,
  logo: new URL("/icon.png", site.url).toString(),
  subOrganization: site.unidades.map((u) => ({
    "@type": "ExerciseGym",
    name: `${site.nomeCompleto} ${u.nome}`,
    telephone: "+" + u.whatsapp,
    address: {
      "@type": "PostalAddress",
      streetAddress: u.endereco,
      addressLocality: u.cidade,
      addressRegion: u.uf,
      addressCountry: "BR",
    },
  })),
};

const marcarAnimacoes = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('lvk-intro'))d.classList.add('sem-intro');else sessionStorage.setItem('lvk-intro','1')}catch(e){d.classList.add('sem-intro')}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtm = site.rastreamento.gtmId;
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        {/* Antes da primeira pintura: liga as animações de rolagem e mostra a abertura só na primeira visita da sessão */}
        <script dangerouslySetInnerHTML={{ __html: marcarAnimacoes }} />
      </head>
      <body>
        {gtm && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
            </Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
            </noscript>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
        <Rastreamento />
        {children}
      </body>
    </html>
  );
}
