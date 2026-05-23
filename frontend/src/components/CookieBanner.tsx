"use client";

import { useState } from "react";

export default function CookieBanner() {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div
      className="glue-cookie-notification-bar"
      role="dialog"
      aria-label="Notificação de cookies"
      aria-modal="false"
    >
      <p className="glue-cookie-notification-bar__text">
        Este site utiliza cookies para melhorar a sua experiência. Saiba mais na
        nossa{" "}
        <a href="/privacy" className="glue-cookie-notification-bar__more">
          Política de Privacidade
        </a>
        .
      </p>

      <button
        className="glue-cookie-notification-bar__reject"
        onClick={() => setHidden(true)}
        aria-label="Rejeitar cookies"
        type="button"
      >
        Rejeitar
      </button>

      <button
        className="glue-cookie-notification-bar__accept"
        onClick={() => setHidden(true)}
        aria-label="Aceitar cookies"
        type="button"
      >
        Aceitar
      </button>
    </div>
  );
}
