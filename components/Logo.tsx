// Símbolo e nome da Lavoyer, desenhados em vetor (mesmo traço do site da rede), com a assinatura Kids.
export function Simbolo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <path d="M32.5 20 L67.5 20" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
      <path d="M76.5 25.25 L83.5 49.75" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
      <path d="M79.75 59.5 L55.25 80.5" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
      <path d="M44.75 80.5 L20.25 59.5" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
      <path d="M16.5 49.75 L23.5 25.25" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ""}`}>
      <Simbolo className="logo-simbolo" />
      <span className="logo-nome">
        <span className="logo-marca">LAVOYER</span>
        <span className="logo-sub">Kids</span>
      </span>
    </span>
  );
}
