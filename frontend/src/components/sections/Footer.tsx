"use client";

import Link from "next/link";

const footerLinks = [
  { label: "GitHub", href: "https://github.com" },
  { label: "Instalação via Docker", href: "/docker" },
  { label: "Licença MIT", href: "/license" },
  { label: "Privacidade", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--mat-sys-surface-container)",
        borderTop: "1px solid var(--mat-sys-outline-variant)",
      }}
    >
      {/* CTA strip */}
      <div
        style={{
          padding: "80px var(--codewiki-applayout-spacing-inline)",
          textAlign: "center",
          background:
            "radial-gradient(ellipse 70% 80% at 50% 100%, rgba(168,199,250,0.07) 0%, transparent 70%)",
        }}
      >
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <p className="eyebrow" style={{ marginBottom: 16 }}>
            Alta performance, baixa latência
          </p>

          <h2
            style={{
              fontFamily: "var(--heading-font-family)",
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              fontWeight: 500,
              color: "var(--mat-sys-on-surface)",
              letterSpacing: "-0.015em",
              lineHeight: 1.2,
              marginBottom: 20,
            }}
          >
            Uma estética desenhada para developers.
          </h2>

          <p
            style={{
              fontFamily: "var(--text-font-family)",
              fontSize: "clamp(0.9375rem, 1.6vw, 1.0625rem)",
              color: "var(--mat-sys-on-surface-variant)",
              lineHeight: 1.7,
              fontWeight: 400,
              marginBottom: 32,
            }}
          >
            Adicione a camada de clareza que faltava ao seu software. O Clarity
            foi desenhado com uma interface premium e dark mode nativo, para que
            a leitura da documentação seja tão fluida quanto o seu ambiente de
            desenvolvimento.
          </p>

          {/* Brand lockup */}
          <div className="brand-lockup" style={{ marginBottom: 8 }}>
            <span
              style={{
                fontSize: "0.875rem",
                fontFamily: "var(--heading-font-family)",
                fontWeight: 600,
                color: "var(--mat-sys-primary)",
              }}
            >
              Clarity.
            </span>
            <span className="divider" aria-hidden="true" />
            <span
              style={{
                fontSize: "0.875rem",
                color: "var(--mat-sys-on-surface-variant)",
                fontFamily: "var(--text-font-family)",
              }}
            >
              Open-source com orgulho.
            </span>
            <span className="divider" aria-hidden="true" />
            <span
              style={{
                fontSize: "0.875rem",
                color: "var(--mat-sys-on-surface-variant)",
                fontFamily: "var(--text-font-family)",
              }}
            >
              Um projeto da RZ Tecnologia.
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
          padding: "20px var(--codewiki-applayout-spacing-inline)",
          borderTop: "1px solid var(--mat-sys-outline-variant)",
        }}
      >
        {/* Copyright */}
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--mat-sys-outline)",
            fontFamily: "var(--text-font-family)",
          }}
        >
          &copy; {new Date().getFullYear()} RZ Tecnologia. Todos os direitos
          reservados.
        </span>

        {/* Nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
          aria-label="Links do rodapé"
        >
          {footerLinks.map((link, i) => (
            <span
              key={link.label}
              style={{ display: "flex", alignItems: "center", gap: 4 }}
            >
              <Link
                href={link.href}
                className="footer-link"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </Link>
              {i < footerLinks.length - 1 && (
                <span
                  style={{
                    color: "var(--mat-sys-outline-variant)",
                    fontSize: "0.75rem",
                    padding: "0 4px",
                  }}
                  aria-hidden="true"
                >
                  |
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
