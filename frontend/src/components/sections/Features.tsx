"use client";

/* SVG icons — replacing emojis */
function IconSparkle() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  );
}
function IconRobot() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <path d="M12 11V7" />
      <circle cx="12" cy="5" r="2" />
      <line
        x1="7"
        y1="15"
        x2="7.01"
        y2="15"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="17"
        y1="15"
        x2="17.01"
        y2="15"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M7 11H3" />
      <path d="M21 11h-4" />
    </svg>
  );
}
function IconZap() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
function IconLink() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  );
}
function IconBarChart() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

interface Feature {
  Icon: React.FC;
  title: string;
  body: string;
}

const features: Feature[] = [
  {
    Icon: IconSparkle,
    title: "Entenda a sua arquitetura, componente a componente.",
    body: "Concentre-se no código que realmente importa. Selecione um serviço, um endpoint ou um componente UI e mergulhe nos detalhes para perceber exatamente como a lógica flui sob a superfície.",
  },
  {
    Icon: IconRobot,
    title: "Inteligência Agnóstica e Autónoma.",
    body: "Alimentado pela API da OpenRouter, o Clarity permite-lhe escolher o motor (modelos open-source até 120b, OpenAI, Claude). O nosso agente gera e mantém uma base de conhecimento rica a partir do código bruto.",
  },
  {
    Icon: IconZap,
    title: "Sincronização Contínua (CI/CD).",
    body: "A documentação vive com o seu código. Sempre que um Pull Request é aceite no seu repositório, os nossos workers analisam o diff e atualizam as definições impactadas em tempo real.",
  },
  {
    Icon: IconLink,
    title: "Integração Profunda com o Código-Fonte.",
    body: "Navegue instantaneamente de uma visão abstrata da arquitetura para a linha exata de código no GitHub. Da descrição de uma interface TypeScript até à sua implementação real num clique.",
  },
  {
    Icon: IconBarChart,
    title: "Diagramas Gerados Dinamicamente.",
    body: "Em vez de tentar decifrar sistemas complexos mentalmente, veja o seu código ganhar vida. O Clarity converte lógica de backend pesada em visualizações de arquitetura claras e intuitivas.",
  },
];

export default function Features() {
  return (
    <section
      style={{
        background: "var(--mat-sys-surface-container)",
        borderTop: "1px solid var(--mat-sys-outline-variant)",
        borderBottom: "1px solid var(--mat-sys-outline-variant)",
        padding: "96px var(--codewiki-applayout-spacing-inline)",
      }}
    >
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ marginBottom: 64, textAlign: "center" }}>
          <p className="eyebrow" style={{ marginBottom: 16 }}>
            Funcionalidades Principais
          </p>
          <h2
            style={{
              fontFamily: "var(--heading-font-family)",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 500,
              color: "var(--mat-sys-on-surface)",
              letterSpacing: "-0.015em",
              lineHeight: 1.2,
              maxWidth: 560,
              margin: "0 auto",
            }}
          >
            A documentação que trabalha para si, com precisão cirúrgica.
          </h2>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {features.map((feature, i) => {
            const { Icon } = feature;
            return (
              <div
                key={i}
                className="card-hover"
                style={{
                  background: "var(--mat-sys-surface-container-high)",
                  border: "1px solid var(--mat-sys-outline-variant)",
                  borderRadius: 16,
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  cursor: "default",
                }}
              >
                {/* Icon container */}
                <span
                  style={{
                    width: 40,
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 10,
                    background: "var(--mat-sys-primary-container)",
                    color: "var(--mat-sys-on-primary-container)",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  <Icon />
                </span>

                <h3
                  style={{
                    fontFamily: "var(--heading-font-family)",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "var(--mat-sys-on-surface)",
                    lineHeight: 1.4,
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--text-font-family)",
                    fontSize: "0.875rem",
                    color: "var(--mat-sys-on-surface-variant)",
                    lineHeight: 1.65,
                    fontWeight: 400,
                  }}
                >
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
