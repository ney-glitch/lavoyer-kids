import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { Logo } from "@/components/Logo";
import { Intro } from "@/components/Intro";
import { AbrirUnidades, ControlePainel, Voltar } from "@/components/PainelCapa";
import { Animacoes } from "@/components/Animacoes";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";
import { IconeWhatsApp } from "@/components/Icones";

function Seta() {
  return (
    <span className="seta" aria-hidden="true">
      →
    </span>
  );
}

export default function Home() {
  const { hero, metodologia, aula, experimental, pais, graduacao, perguntas, textos, unidades } = site;
  const niveis = graduacao.niveis;
  const completa = niveis.every((n) => n.texto);

  return (
    <>
      <Intro />
      <main>
        {/* Capa: headline sobre a foto e três cartões flutuando por cima, no mesmo modelo do site da rede */}
        <section id="capa" className="capa" data-painel="inicio">
          <header className="topo">
            <a href="#capa" className="topo-logo" aria-label={`${site.nomeCompleto}, início`}>
              <Logo />
            </a>
            <nav className="topo-nav" aria-label={textos.navRotulo}>
              <a href="#metodologia">{textos.nav.metodologia}</a>
              <a href="#graduacao">{textos.nav.graduacao}</a>
              <a href="#pais">{textos.nav.pais}</a>
              <a href="#duvidas">{textos.nav.duvidas}</a>
            </nav>
            <AbrirUnidades className="botao botao-claro topo-cta">{hero.cta}</AbrirUnidades>
          </header>

          <div className="capa-foto">
            <Image src={hero.foto} alt={hero.fotoAlt} fill priority sizes="(max-width: 860px) 100vw, 62vw" />
          </div>

          <div className="capa-conteudo capa-inicio">
            <h1 className="capa-titulo">{hero.titulo}</h1>
            <ul className="cartoes">
              {hero.cartoes.map((c, i) => {
                const miolo = (
                  <>
                    <span className="cartao-texto">
                      <span className="cartao-etiqueta">{c.etiqueta}</span>
                      <span className="cartao-titulo">{c.titulo}</span>
                    </span>
                    <Seta />
                  </>
                );
                return (
                  <li key={c.titulo} style={{ "--i": i } as React.CSSProperties}>
                    {c.acao === "agendar" ? (
                      <AbrirUnidades className="cartao cartao-principal">{miolo}</AbrirUnidades>
                    ) : (
                      <a href={c.href} className="cartao">
                        {miolo}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Painel de unidades: abre no lugar da capa */}
          <div id="painel-unidades" className="capa-conteudo capa-unidades" tabIndex={-1}>
            <div className="painel-unidades">
              <Voltar className="voltar">{textos.voltar}</Voltar>
              <h2>{textos.unidadesTitulo}</h2>
              <p className="painel-nota">{textos.unidadesNota}</p>
              <ul className="unidades-lista">
                {unidades.map((u) => (
                  <li key={u.slug} className="unidade-linha">
                    <h3>{u.nome}</h3>
                    <p className="unidade-linha-endereco">
                      {u.endereco}, {u.bairro}, {u.cidade} ({u.uf})
                    </p>
                    <div className="unidade-linha-acoes">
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
          </div>
        </section>

        {/* Metodologia: seis níveis (escada que acende) e como é a aula */}
        <section id="metodologia" className="secao conheca">
          <div className="secao-dentro">
            <div className="conheca-intro">
              <div>
                <h2 data-revela>{metodologia.titulo}</h2>
                <p data-revela>{metodologia.texto}</p>
                <ul className="pontos-lista" data-revela>
                  {metodologia.pontos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="conheca-foto" data-revela>
                <Image src={metodologia.foto} alt={metodologia.fotoAlt} fill sizes="(max-width: 860px) 100vw, 480px" />
              </div>
            </div>

            <ol
              className={completa ? "escada escada-completa" : "escada"}
              aria-label={metodologia.titulo}
              style={{ "--n": niveis.length } as React.CSSProperties}
            >
              {niveis.map((n, i) => (
                <li
                  key={i}
                  className="degrau"
                  data-acende
                  style={{ "--i": i, ...(n.pulseira ? { "--cor-pulseira": n.pulseira } : {}) } as React.CSSProperties}
                >
                  <span className={n.pulseira ? "pulseira pulseira-cor" : "pulseira"} aria-hidden="true" />
                  <span className="degrau-num">{i + 1}</span>
                  <h3>{n.nome ?? graduacao.rotuloNivel(i + 1)}</h3>
                  {n.texto && <p>{n.texto}</p>}
                </li>
              ))}
            </ol>
            {!completa && (
              <div className="escada-legenda">
                {niveis.map((n, i) =>
                  n.texto ? (
                    <p key={i}>
                      <strong>{n.nome ?? graduacao.rotuloNivel(i + 1)}</strong> {n.texto}
                    </p>
                  ) : null,
                )}
              </div>
            )}
            <p className="nota-pulseira">{graduacao.notaPulseira}</p>

            <div className="aula">
              <div className="aula-foto" data-revela>
                <Image src={aula.foto} alt={aula.fotoAlt} fill sizes="(max-width: 860px) 100vw, 520px" />
              </div>
              <div>
                <h2 data-revela>{aula.titulo}</h2>
                <ul className="aula-itens">
                  {aula.itens.map((it) => (
                    <li key={it.titulo} data-revela>
                      <h3>{it.titulo}</h3>
                      <p>{it.texto}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="passos-titulo" data-revela>
                  {experimental.titulo}
                </h3>
                <ol className="passos">
                  {experimental.passos.map((p, i) => (
                    <li key={p} data-revela>
                      <span className="passo-num">{i + 1}</span>
                      <p>{p}</p>
                    </li>
                  ))}
                </ol>
                <AbrirUnidades className="botao botao-azul">{hero.cta}</AbrirUnidades>
              </div>
            </div>
          </div>
        </section>

        <section id="graduacao" className="secao graduacao">
          <div className="secao-dentro">
            <div className="graduacao-intro">
              <h2 data-revela>{graduacao.titulo}</h2>
              <p data-revela>{graduacao.texto}</p>
            </div>
            <div className="frase-fotos">
              {graduacao.fotos.map((f) => (
                <div key={f.src} className="frase-foto" data-revela>
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 860px) 33vw, 380px" />
                </div>
              ))}
            </div>
            <ul className="graduacao-destaques">
              {graduacao.destaques.map((d) => (
                <li key={d.titulo} data-revela>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </li>
              ))}
            </ul>
            <p className="frase-texto" data-revela>
              {graduacao.frase}
            </p>
          </div>
        </section>

        {/* Para os pais: treino no mesmo horário e link de volta para o site da rede */}
        <section id="pais" className="secao pais">
          <div className="secao-dentro pais-grade">
            <div className="pais-foto" data-revela>
              <Image src={pais.foto} alt={pais.fotoAlt} fill sizes="(max-width: 860px) 100vw, 560px" />
            </div>
            <div>
              <h2 data-revela>{pais.titulo}</h2>
              <p className="pais-texto" data-revela>
                {pais.texto}
              </p>
              <ul className="aula-itens">
                {pais.itens.map((it) => (
                  <li key={it.titulo} data-revela>
                    <h3>{it.titulo}</h3>
                    <p>{it.texto}</p>
                  </li>
                ))}
              </ul>
              <div className="pais-acoes" data-revela>
                <AbrirUnidades className="botao botao-claro">{hero.cta}</AbrirUnidades>
                <a href={pais.linkRede.url} className="link-claro">
                  {pais.linkRede.rotulo} <Seta />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="duvidas" className="secao duvidas">
          <div className="secao-dentro duvidas-grade">
            <h2 data-revela>{textos.duvidasTitulo}</h2>
            <div>
              {perguntas.map((q) => (
                <details key={q.p} className="pergunta">
                  <summary>{q.p}</summary>
                  <p>{q.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="secao-dentro rodape-grade">
          <div>
            <Logo />
            <p className="rodape-nota">{textos.rodapeNota}</p>
            <a href={site.instagram} target="_blank" rel="noopener" className="rodape-insta">
              {site.instagramHandle}
            </a>
            <a href={pais.linkRede.url} className="rodape-insta">
              {textos.rodapeRede}
            </a>
          </div>
          <ul className="rodape-unidades">
            {unidades.map((u) => (
              <li key={u.slug}>
                <strong>{u.nome}</strong>
                <BotaoWhatsApp
                  local="rodape"
                  unidade={u.slug}
                  numero={u.whatsapp}
                  mensagem={site.mensagemUnidade(u.nome)}
                  className="rodape-whats"
                >
                  {u.whatsappExibicao}
                </BotaoWhatsApp>
              </li>
            ))}
          </ul>
        </div>
        <div className="secao-dentro rodape-base">
          <span>
            © {new Date().getFullYear()} {site.rede}
          </span>
          <Link href="/privacidade">{textos.privacidade}</Link>
        </div>
      </footer>

      <ControlePainel />
      <Animacoes />
      <BarraMobile alvo="capa">{hero.cta}</BarraMobile>
    </>
  );
}
