"use client";

function DiagramIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

export default function Diagrams() {
  return (
    <section
      style={{
        padding: "96px var(--codewiki-applayout-spacing-inline)",
        background: "var(--mat-sys-surface)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 1152,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
          gap: 64,
          alignItems: "center",
        }}
      >
        {/* Left: text */}
        <div>
          {/* Feature card — matches screenshot style */}
          <div
            style={{
              background: "var(--mat-sys-surface-container)",
              border: "1px solid var(--mat-sys-outline-variant)",
              borderRadius: 16,
              padding: 24,
              marginBottom: 40,
              maxWidth: 400,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--mat-sys-primary-container)",
                  color: "var(--mat-sys-on-primary-container)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <DiagramIcon />
              </span>
              <span
                style={{
                  fontFamily: "var(--heading-font-family)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  color: "var(--mat-sys-on-surface)",
                }}
              >
                Diagramas
              </span>
            </div>
            <p
              style={{
                fontFamily: "var(--text-font-family)",
                fontSize: "0.875rem",
                color: "var(--mat-sys-on-surface-variant)",
                lineHeight: 1.65,
              }}
            >
              Em vez de tentar decifrar sistemas complexos mentalmente, veja
              como o seu código se transforma em visualizações claras e
              intuitivas que dão vida à sua arquitetura.
            </p>
          </div>

          <h2
            style={{
              fontFamily: "var(--heading-font-family)",
              fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
              fontWeight: 500,
              color: "var(--mat-sys-on-surface)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Converse com a sua{" "}
            <span className="gradient-text">base de código.</span>
          </h2>

          <p
            style={{
              fontFamily: "var(--text-font-family)",
              fontSize: "clamp(0.9375rem, 1.6vw, 1.0625rem)",
              color: "var(--mat-sys-on-surface-variant)",
              lineHeight: 1.7,
              fontWeight: 400,
              maxWidth: 440,
            }}
          >
            Faça perguntas sobre a sua arquitetura, encontre definições de
            funções e compreenda lógica complexa em linguagem natural. É como
            ter um engenheiro de software sénior disponível 24/7.
          </p>
        </div>

        {/* Right: 3D cube visual + connector lines */}
        <div
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            minHeight: 360,
          }}
        >
          {/* Background connector lines — matching screenshot */}
          <svg
            width="100%"
            height="360"
            viewBox="0 0 400 360"
            fill="none"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* horizontal lines left */}
            {[80, 120, 160, 200, 240, 280].map((y, i) => (
              <line
                key={i}
                x1="0"
                y1={y}
                x2="150"
                y2={y}
                stroke="rgba(68,162,255,0.15)"
                strokeWidth="1"
              />
            ))}
            {/* horizontal lines right */}
            {[100, 140, 180, 220, 260].map((y, i) => (
              <line
                key={i}
                x1="250"
                y1={y}
                x2="400"
                y2={y}
                stroke="rgba(68,162,255,0.15)"
                strokeWidth="1"
              />
            ))}
            {/* dots */}
            {[
              [20, 80],
              [20, 160],
              [20, 240],
              [380, 100],
              [380, 180],
              [380, 260],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="rgba(68,162,255,0.35)"
              />
            ))}
          </svg>

          {/* 3D cube */}
          <div className="cube-scene" style={{ zIndex: 1 }}>
            <div className="cube">
              {(
                ["front", "back", "left", "right", "top", "bottom"] as const
              ).map((f) => (
                <div key={f} className={`cube-face cube-face--${f}`}>
                  {/* inner lines on front face */}
                  {f === "front" && (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        padding: 16,
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        justifyContent: "center",
                      }}
                    >
                      {[60, 80, 50, 70].map((w, i) => (
                        <div
                          key={i}
                          style={{
                            height: 6,
                            width: `${w}%`,
                            borderRadius: 3,
                            background: "rgba(68,162,255,0.3)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: stack */}
      <style>{`
        @media (max-width: 768px) {
          .diagrams-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
