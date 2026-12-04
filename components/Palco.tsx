"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { site, type Painel } from "@/site.config";
import { Logo, Simbolo } from "@/components/Logo";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { IconeWhatsApp } from "@/components/Icones";

// A abertura funciona como um palco: o menu troca o conteúdo no lugar (com transição curta)
// em vez de rolar a página. O painel aberto fica no endereço (#unidades etc.) para poder ser compartilhado.
const PAINEIS: Painel[] = ["inicio", "metodologia", "aula", "unidades", "pais"];

// Sem foto real, o lado da imagem mostra uma escada com um degrau por nível: o símbolo sobe um degrau a cada painel.
const DEGRAU_DO_PAINEL: Record<Painel, number> = { inicio: 0, metodologia: 2, aula: 3, unidades: 4, pais: 6 };

function painelDoEndereco(): Painel {
  const h = window.location.hash.replace("#", "") as Painel;
  return PAINEIS.includes(h) ? h : "inicio";
}

function Voltar({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return (
    <button type="button" className="voltar" onClick={onClick}>
      <span aria-hidden="true">←</span> {rotulo}
    </button>
  );
}

function EscadaMarca({ painel }: { painel: Painel }) {
  const total = site.graduacao.niveis.length;
  return (
    <div className="marca-escada" style={{ "--subiu": Math.min(DEGRAU_DO_PAINEL[painel], total - 1), "--n": total } as React.CSSProperties}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="marca-degrau" style={{ "--i": i } as React.CSSProperties} />
      ))}
      <Simbolo className="marca-heroi" />
    </div>
  );
}

export function Palco() {
  const { hero, paineis, metodologia, aula, experimental, unidades, pais, textos } = site;
  const [painel, setPainel] = useState<Painel>("inicio");
  const fotos = paineis.fotos;
  const temFotos = Object.keys(fotos).length > 0;

  useEffect(() => {
    const sync = () => setPainel(painelDoEndereco());
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("abrir-painel", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("abrir-painel", sync);
    };
  }, []);

  const abrir = useCallback((p: Painel) => {
    setPainel(p);
    const url = p === "inicio" ? window.location.pathname : `#${p}`;
    window.history.pushState(null, "", url);
    const palco = document.getElementById("palco");
    if (palco && palco.getBoundingClientRect().top < -40) palco.scrollIntoView({ behavior: "smooth" });
    requestAnimationFrame(() => document.getElementById(`painel-${p}`)?.focus({ preventScroll: true }));
  }, []);

  return (
    <section id="palco" className="palco" data-painel={painel}>
      <header className="topo">
        <div className="topo-dentro">
          <button type="button" className="topo-logo" onClick={() => abrir("inicio")} aria-label={`LAVOYER Kids, ${site.paineis.voltar.toLowerCase()}`}>
            <Logo />
          </button>
          <nav className="topo-nav" aria-label={textos.navRotulo}>
            {paineis.menu.map((m) => (
              <button key={m.id} type="button" onClick={() => abrir(m.id)} aria-current={painel === m.id ? "true" : undefined}>
                {m.rotulo}
              </button>
            ))}
          </nav>
          <button type="button" className="botao botao-claro topo-cta" onClick={() => abrir("unidades")}>
            {hero.cta}
          </button>
        </div>
      </header>

      <div className="palco-fotos" aria-hidden="true">
        {temFotos ? (
          PAINEIS.map((p) => {
            const f = fotos[p] ?? fotos.inicio;
            if (!f) return null;
            return (
              <Image
                key={p}
                src={f.src}
                alt=""
                fill
                priority={p === "inicio"}
                sizes="(max-width: 860px) 100vw, 44vw"
                className={painel === p ? "ativa" : undefined}
              />
            );
          })
        ) : (
          <EscadaMarca painel={painel} />
        )}
      </div>

      <div className="palco-conteudo">
        {painel === "inicio" && (
          <div id="painel-inicio" className="painel" tabIndex={-1}>
            <h1>{hero.titulo}</h1>
            <p className="hero-lead">{hero.texto}</p>
            <button type="button" id="hero-acoes" className="botao botao-claro" onClick={() => abrir("unidades")}>
              {hero.cta}
            </button>
            <ul className="palco-menu">
              {paineis.menu.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => abrir(m.id)}>
                    {m.rotulo}
                    <span aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {painel === "metodologia" && (
          <div id="painel-metodologia" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{metodologia.titulo}</h2>
            <p className="painel-texto">{metodologia.texto}</p>
            <ul className="pontos-lista">
              {metodologia.pontos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a href="#graduacao" className="link-claro">
              {paineis.verGraduacao}
            </a>
          </div>
        )}

        {painel === "aula" && (
          <div id="painel-aula" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{aula.titulo}</h2>
            <ul className="painel-itens">
              {aula.itens.map((it) => (
                <li key={it.titulo}>
                  <h3>{it.titulo}</h3>
                  <p>{it.texto}</p>
                </li>
              ))}
            </ul>
            <h3 className="painel-subtitulo">{experimental.titulo}</h3>
            <ol className="passos">
              {experimental.passos.map((p, i) => (
                <li key={p}>
                  <span className="passo-num">{i + 1}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <button type="button" className="botao botao-claro" onClick={() => abrir("unidades")}>
              {hero.cta}
            </button>
          </div>
        )}

        {painel === "unidades" && (
          <div id="painel-unidades" className="painel painel-largo" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{textos.unidadesTitulo}</h2>
            <p className="painel-texto">{textos.unidadesNota}</p>
            <ul className="unidades-lista">
              {unidades.map((u) => (
                <li key={u.slug} className="unidade-linha">
                  <div>
                    <h3>{u.nome}</h3>
                    <p className="unidade-endereco">
                      {u.endereco}, {u.bairro}, {u.cidade} ({u.uf})
                    </p>
                  </div>
                  <div className="unidade-acoes">
                    <BotaoWhatsApp
                      local="painel-unidades"
                      unidade={u.slug}
                      numero={u.whatsapp}
                      mensagem={site.mensagemUnidade(u.nome)}
                      className="botao botao-claro botao-pequeno"
                    >
                      <IconeWhatsApp />
                      {textos.agendar}
                    </BotaoWhatsApp>
                    <a href={u.mapa} target="_blank" rel="noopener" className="link-claro">
                      {textos.comoChegar}
                    </a>
                    <a href={`https://www.instagram.com/${u.instagram}/`} target="_blank" rel="noopener" className="link-claro">
                      {textos.instagramUnidade(u.instagram)}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {painel === "pais" && (
          <div id="painel-pais" className="painel" tabIndex={-1}>
            <Voltar rotulo={paineis.voltar} onClick={() => abrir("inicio")} />
            <h2>{pais.titulo}</h2>
            <p className="painel-texto">{pais.texto}</p>
            <ul className="painel-itens">
              {pais.itens.map((it) => (
                <li key={it.titulo}>
                  <h3>{it.titulo}</h3>
                  <p>{it.texto}</p>
                </li>
              ))}
            </ul>
            <div className="painel-acoes">
              <button type="button" className="botao botao-claro" onClick={() => abrir("unidades")}>
                {hero.cta}
              </button>
              <a href={pais.linkRede.url} target="_blank" rel="noopener" className="link-claro">
                {pais.linkRede.rotulo}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
