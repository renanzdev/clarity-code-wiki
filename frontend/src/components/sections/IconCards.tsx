"use client";

/* SVG icons replacing emojis */
function IconBook() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}
function IconCode() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function IconChat() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}
function IconMonitor() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

const cards = [
  { icon: <IconBook />, label: "Documentação" },
  { icon: <IconCode />, label: "Código-Fonte", featured: true },
  { icon: <IconChat />, label: "Chat & Q&A" },
  { icon: <IconMonitor />, label: "Arquitetura" },
];

export default function IconCards() {
  return (
    <section
      style={{
        padding: "80px var(--codewiki-applayout-spacing-inline) 96px",
        background: "var(--mat-sys-surface)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 16,
          flexWrap: "wrap",
          maxWidth: 760,
          margin: "0 auto",
        }}
      >
        {cards.map((card, i) => (
          <div
            key={card.label}
            className="neon-card"
            style={{
              width: card.featured ? 200 : 160,
              height: card.featured ? 200 : 160,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div className="neon-icon" aria-hidden="true">
              {card.icon}
            </div>
            <span
              style={{
                fontSize: "0.75rem",
                fontFamily: "var(--text-font-family)",
                color: "var(--mat-sys-on-surface-variant)",
                letterSpacing: "0.03em",
              }}
            >
              {card.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
