"use client";

export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        minHeight: "calc(100vh - var(--app-bar-height, 104px))",
        padding: "120px var(--codewiki-applayout-spacing-inline) 0",
        background:
          "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(168,199,250,0.11) 0%, transparent 70%)",
      }}
    >
      {/* Grid texture */}
      <div
        className="grid-texture pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Badge */}
      <div
        className="badge badge-primary fade-in-up fade-in-up-1"
        style={{ marginBottom: 32 }}
      >
        <span className="badge-pulse" aria-hidden="true" />
        Open-source · Totalmente gratuito
      </div>

      {/* Eyebrow */}
      <p
        className="eyebrow fade-in-up fade-in-up-2"
        style={{ marginBottom: 16 }}
      >
        Clarity by RenanDev
      </p>

      {/* Headline */}
      <h1
        className="fade-in-up fade-in-up-3"
        style={{
          fontFamily: "var(--heading-font-family)",
          fontWeight: 500,
          fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: "var(--mat-sys-on-surface)",
          maxWidth: 820,
          marginBottom: 24,
        }}
      >
        Wiki de <span className="gradient-text">código</span>
      </h1>

      {/* Subheadline */}
      <p
        className="fade-in-up fade-in-up-4"
        style={{
          fontFamily: "var(--text-font-family)",
          fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
          color: "var(--mat-sys-on-surface-variant)",
          fontWeight: 400,
          lineHeight: 1.65,
          maxWidth: 580,
          marginBottom: 40,
        }}
      >
        Uma nova perspetiva sobre desenvolvimento para a era dos agentes.
        Documentação gerada pelo Clarity,{" "}
        <span
          style={{
            fontWeight: 600,
            color: "var(--mat-sys-on-surface)",
            textDecoration: "underline",
            textDecorationColor: "rgba(68,162,255,0.4)",
            textUnderlineOffset: 4,
          }}
        >
          sempre atualizada.
        </span>
      </p>

      {/* Search bar */}
      <div
        className="fade-in-up fade-in-up-5"
        style={{
          width: "100%",
          maxWidth: 500,
          marginBottom: 56,
          position: "relative",
        }}
      >
        <div className="search-input-wrap" style={{ maxWidth: "100%" }}>
          <input
            type="search"
            className="search-input"
            placeholder="Encontre repositórios de código aberto"
            aria-label="Pesquisar repositórios"
            style={{
              height: 56,
              fontSize: "1rem",
              paddingLeft: 24,
              paddingRight: 56,
            }}
          />
          <span
            className="search-icon"
            style={{ right: 20, fontSize: 22 }}
            aria-hidden="true"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
        </div>
      </div>

      {/* Bar chart visual */}
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          maxWidth: 720,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 10,
          padding: "0 24px",
        }}
      >
        {[80, 130, 60, 160, 100, 130, 80].map((h, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: h,
              background: "rgba(11,87,208,0.06)",
              border: "1px solid rgba(68,162,255,0.22)",
              borderRadius: "10px 10px 0 0",
              position: "relative",
              overflow: "hidden",
              animation: `fadeInUp 0.6s ease ${0.1 * i + 0.5}s both`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent, rgba(68,162,255,0.7), transparent)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background:
            "linear-gradient(to bottom, transparent, var(--mat-sys-surface))",
          pointerEvents: "none",
        }}
      />
    </section>
  );
}
