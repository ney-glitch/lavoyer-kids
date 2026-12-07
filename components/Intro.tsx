// Abertura animada: o símbolo da Lavoyer sobe os seis degraus do Kids (um por nível) e a cortina abre para a capa.
// Tudo em CSS e SVG desenhado aqui, sem imagem nem biblioteca, e a capa carrega por baixo enquanto isso.
// Aparece só na primeira visita da sessão (o script do layout marca html.sem-intro) e some com "reduzir movimento".
const DEGRAUS = 6; // seis níveis do Kids
const LARGURA = 30;
const ALTURA = 18;
const X0 = 20;
const Y0 = 150;

export function Intro() {
  let escada = `M${X0} ${Y0}`;
  for (let i = 0; i < DEGRAUS; i++) escada += ` v-${ALTURA} h${LARGURA}`;

  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox="0 0 250 170" className="intro-svg">
        <path d={escada} className="intro-escada" fill="none" />
        <g className="intro-salto">
          <g transform={`translate(${X0 + LARGURA / 2 - 12} ${Y0 - ALTURA - 24}) scale(0.24)`}>
            <path d="M32.5 20 L67.5 20" />
            <path d="M76.5 25.25 L83.5 49.75" />
            <path d="M79.75 59.5 L55.25 80.5" />
            <path d="M44.75 80.5 L20.25 59.5" />
            <path d="M16.5 49.75 L23.5 25.25" />
          </g>
        </g>
      </svg>
      <span className="intro-marca">LAVOYER <span>KIDS</span></span>
    </div>
  );
}
