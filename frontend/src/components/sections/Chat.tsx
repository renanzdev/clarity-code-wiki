"use client";

import Link from "next/link";

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

export default function Chat() {
  return (
    <section
      style={{
        padding: "96px var(--codewiki-applayout-spacing-inline)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        background: "var(--mat-sys-surface)",
      }}
    >
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Eyebrow */}
        <p
          className="eyebrow"
          style={{ color: "var(--mat-sys-secondary)", marginBottom: 20 }}
        >
          Interatividade / Chat
        </p>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "var(--heading-font-family)",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 500,
            color: "var(--mat-sys-on-surface)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            marginBottom: 32,
          }}
        >
          Converse com a sua base de código.
        </h2>

        {/* Chat mockup */}
        <div
          style={{
            background: "var(--mat-sys-surface-container)",
            border: "1px solid var(--mat-sys-outline-variant)",
            borderRadius: 16,
            padding: 24,
            marginBottom: 32,
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* User bubble */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                justifyContent: "flex-end",
              }}
            >
              <div className="chat-bubble-user">
                Como foi implementado o payment gateway?
              </div>
              <div
                className="chat-avatar"
                style={{
                  background: "var(--mat-sys-secondary-container)",
                  color: "var(--mat-sys-on-secondary-container)",
                }}
                aria-label="Utilizador"
              >
                EU
              </div>
            </div>

            {/* AI bubble */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div
                className="chat-avatar"
                style={{
                  background: "var(--mat-sys-primary-container)",
                  color: "var(--mat-sys-on-primary-container)",
                }}
                aria-label="Clarity AI"
              >
                CL
              </div>
              <div className="chat-bubble-ai">
                O payment gateway usa o{" "}
                <code className="chat-code-inline">PaymentService</code> em{" "}
                <code className="chat-code-inline">
                  src/services/payment.ts
                </code>
                . A integração é feita via Stripe SDK com webhooks para
                confirmação assíncrona...
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <p
          style={{
            fontFamily: "var(--text-font-family)",
            fontSize: "clamp(0.9375rem, 1.8vw, 1.0625rem)",
            color: "var(--mat-sys-on-surface-variant)",
            lineHeight: 1.7,
            fontWeight: 400,
            marginBottom: 32,
          }}
        >
          Tem dúvidas sobre como um payment gateway foi implementado? Precisa de
          encontrar a definição de uma função de encriptação? Faça perguntas
          diretas sobre a sua arquitetura e compreenda lógicas complexas em
          linguagem natural. É como ter um Engenheiro de Software Sénior da sua
          equipa disponível 24 horas por dia, 7 dias por semana.
        </p>

        {/* CTA */}
        <Link
          href="/chat"
          className="btn"
          style={{
            background: "var(--mat-sys-secondary-container)",
            color: "var(--mat-sys-on-secondary-container)",
            border: "1px solid var(--mat-sys-outline-variant)",
            display: "inline-flex",
          }}
        >
          Testar o Chat do Clarity
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
