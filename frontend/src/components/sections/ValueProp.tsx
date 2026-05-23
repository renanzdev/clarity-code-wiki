"use client";

import Link from "next/link";

function ArrowRightIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const codeLines = [
  { type: "comment", text: "// Simulando lógica interna" },
  {
    type: "keyword",
    text: "function ",
    suffix: { type: "function", text: "testApp" },
    end: "() {",
  },
  {
    type: "indent",
    parts: [
      { type: "keyword", text: "const " },
      { type: "variable", text: "users" },
      { type: "text", text: " = [" },
      { type: "string", text: '"Alice"' },
      { type: "text", text: ", " },
      { type: "string", text: '"Bob"' },
      { type: "text", text: ", " },
      { type: "string", text: '"Charlie"' },
      { type: "text", text: "];" },
    ],
  },
  {
    type: "indent",
    parts: [
      { type: "keyword", text: "const " },
      { type: "variable", text: "activeUser" },
      { type: "text", text: " = " },
      { type: "variable", text: "users" },
      { type: "text", text: "[" },
      { type: "function", text: "Math.floor" },
      { type: "text", text: "(" },
      { type: "function", text: "Math.random" },
      { type: "text", text: "() * " },
      { type: "variable", text: "users" },
      { type: "text", text: ".length)];" },
    ],
  },
  {
    type: "indent",
    parts: [
      { type: "function", text: "console" },
      { type: "text", text: ".log(" },
      { type: "string", text: '"Welcome "' },
      { type: "text", text: " + " },
      { type: "variable", text: "activeUser" },
      { type: "text", text: ");" },
    ],
  },
  { type: "text", text: "}" },
  { type: "blank" },
  { type: "comment", text: "// CSS — Page styling" },
  { type: "cyan-selector", text: "body" },
  { type: "brace-open", text: " {" },
  {
    type: "indent",
    parts: [
      { type: "variable", text: "background-color" },
      { type: "text", text: ": " },
      { type: "string", text: "#202c34" },
      { type: "text", text: ";" },
    ],
  },
  {
    type: "indent",
    parts: [
      { type: "variable", text: "font-family" },
      { type: "text", text: ": " },
      { type: "string", text: "'Courier New'" },
      { type: "text", text: ", monospace;" },
    ],
  },
  {
    type: "indent",
    parts: [
      { type: "variable", text: "color" },
      { type: "text", text: ": " },
      { type: "string", text: "#61dafb" },
      { type: "text", text: ";" },
    ],
  },
  { type: "text", text: "}" },
];

const colorMap: Record<string, string> = {
  comment: "#6e7681",
  keyword: "#ff7b72",
  string: "#a5d6ff",
  function: "#d2a8ff",
  variable: "#ffa657",
  text: "#e6edf3",
  cyan: "#39d353",
};

function CodePart({ type, text }: { type: string; text: string }) {
  const color = colorMap[type] ?? colorMap.text;
  return <span style={{ color }}>{text}</span>;
}

export default function ValueProp() {
  return (
    <section
      style={{
        padding: "96px var(--codewiki-applayout-spacing-inline)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        background: "var(--mat-sys-surface-container)",
        borderTop: "1px solid var(--mat-sys-outline-variant)",
        borderBottom: "1px solid var(--mat-sys-outline-variant)",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Eyebrow */}
        <p className="eyebrow" style={{ marginBottom: 20 }}>
          Experimente no seu próprio repositório
        </p>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "var(--heading-font-family)",
            fontSize: "clamp(1.875rem, 5vw, 3rem)",
            fontWeight: 500,
            color: "var(--mat-sys-on-surface)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            marginBottom: 24,
          }}
        >
          Experimente com o seu próprio{" "}
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <span className="gradient-text">repositório privado.</span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "var(--mat-sys-surface-container-highest)",
                color: "var(--mat-sys-on-surface-variant)",
                border: "1px solid var(--mat-sys-outline-variant)",
                borderRadius: "var(--mat-sys-corner-full)",
                padding: "4px 14px",
                fontSize: "0.8125rem",
                fontFamily: "var(--text-font-family)",
                fontWeight: 500,
                verticalAlign: "middle",
              }}
            >
              Em breve
            </span>
          </span>
        </h2>

        {/* Body */}
        <p
          style={{
            fontFamily: "var(--text-font-family)",
            fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
            color: "var(--mat-sys-on-surface-variant)",
            lineHeight: 1.7,
            fontWeight: 400,
            marginBottom: 40,
          }}
        >
          Pare de documentar. Comece a entender. Conecte o seu repositório
          privado ao Clarity e obtenha uma Wiki de código elegante e interativa
          que se mantém perfeitamente sincronizada com as suas alterações.
          Esqueça a documentação desatualizada para sempre.
        </p>

        {/* Code demo — rendered from data, zero JSX special chars */}
        <div
          className="code-block"
          style={{ textAlign: "left", marginBottom: 40 }}
          aria-hidden="true"
        >
          {codeLines.map((line, i) => {
            if (line.type === "blank") {
              return (
                <span key={i} className="code-line">
                  &nbsp;
                </span>
              );
            }
            if (line.type === "comment") {
              return (
                <span key={i} className="code-line">
                  <span style={{ color: colorMap.comment }}>{line.text}</span>
                </span>
              );
            }
            if (line.type === "indent" && Array.isArray(line.parts)) {
              return (
                <span key={i} className="code-line">
                  <span>{"  "}</span>
                  {line.parts.map((p, j) => (
                    <CodePart key={j} type={p.type} text={p.text} />
                  ))}
                </span>
              );
            }
            if (line.type === "cyan-selector") {
              return (
                <span key={i} className="code-line">
                  <span style={{ color: colorMap.cyan }}>{line.text}</span>
                </span>
              );
            }
            return (
              <span key={i} className="code-line">
                <span style={{ color: colorMap.text }}>{line.text}</span>
              </span>
            );
          })}
        </div>

        {/* CTA */}
        <Link
          href="/install"
          className="btn btn-gradient"
          style={{ display: "inline-flex" }}
        >
          Instalar no meu Servidor
          <ArrowRightIcon />
        </Link>

        {/* Divider */}
        <div className="section-divider" style={{ marginTop: 64 }} />
      </div>
    </section>
  );
}
