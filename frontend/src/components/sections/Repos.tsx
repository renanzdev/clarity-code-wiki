"use client";

function StarIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

interface Repo {
  name: string;
  description: string;
  stars: string;
  langColor: string;
  href: string;
}

const repos: Repo[] = [
  {
    name: "react",
    description: "Biblioteca para interfaces de utilizador web e nativas.",
    stars: "242,5 mil",
    langColor: "#61DAFB",
    href: "https://github.com/facebook/react",
  },
  {
    name: "python-sdk",
    description:
      "O SDK oficial do Python para servidores e clientes do Protocolo de Contexto de Modelo (MCP).",
    stars: "21,4 mil",
    langColor: "#3776AB",
    href: "https://github.com/modelcontextprotocol/python-sdk",
  },
  {
    name: "open-claw",
    description:
      "Seu próprio assistente pessoal de IA. Qualquer sistema operacional. Qualquer plataforma.",
    stars: "92,7 mil",
    langColor: "#FF4136",
    href: "https://github.com",
  },
  {
    name: "kubernetes",
    description: "Orquestração e gestão de contentores a nível de produção.",
    stars: "120,1 mil",
    langColor: "#326CE5",
    href: "https://github.com/kubernetes/kubernetes",
  },
];

export default function Repos() {
  return (
    <section
      style={{
        background: "var(--mat-sys-surface-container)",
        borderTop: "1px solid var(--mat-sys-outline-variant)",
        borderBottom: "1px solid var(--mat-sys-outline-variant)",
        padding: "80px var(--codewiki-applayout-spacing-inline)",
      }}
    >
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p className="eyebrow" style={{ marginBottom: 12 }}>
            Repositórios Públicos
          </p>
          <h2
            style={{
              fontFamily: "var(--heading-font-family)",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 500,
              color: "var(--mat-sys-on-surface)",
              letterSpacing: "-0.015em",
            }}
          >
            Veja como o Clarity interpreta arquiteturas em grande escala
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover"
              style={{
                background: "var(--mat-sys-surface-container-high)",
                border: "1px solid var(--mat-sys-outline-variant)",
                borderRadius: 12,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                textDecoration: "none",
              }}
            >
              {/* Lang dot + name */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: repo.langColor,
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                />
                <span
                  style={{
                    fontFamily: "var(--code-font-family)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "var(--mat-sys-on-surface)",
                  }}
                >
                  {repo.name}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  fontFamily: "var(--text-font-family)",
                  fontSize: "0.8125rem",
                  color: "var(--mat-sys-on-surface-variant)",
                  lineHeight: 1.5,
                  flex: 1,
                }}
              >
                {repo.description}
              </p>

              {/* Stars */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.75rem",
                  color: "var(--mat-sys-outline)",
                }}
              >
                <StarIcon />
                <span>{repo.stars}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
