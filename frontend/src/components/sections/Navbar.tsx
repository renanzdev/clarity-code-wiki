"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true); // default dark (matching site)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", dark);
  }, [dark]);

  return (
    <header
      className={`navbar${scrolled ? " scrolled" : ""}`}
      style={{ justifyContent: "space-between" }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
          flexShrink: 0,
        }}
      >
        {/* Colourful stack logo — matches Code Wiki icon style */}
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="0" y="20" width="32" height="6" rx="2" fill="#4285F4" />
          <rect x="4" y="13" width="24" height="6" rx="2" fill="#EA4335" />
          <rect x="8" y="6" width="16" height="6" rx="2" fill="#FBBC04" />
          <rect x="12" y="0" width="8" height="5" rx="2" fill="#34A853" />
        </svg>
        <span
          style={{
            fontFamily: "var(--heading-font-family)",
            fontWeight: 500,
            fontSize: "1.0625rem",
            color: "var(--mat-sys-on-surface)",
            letterSpacing: "-0.01em",
          }}
        >
          Clarity
        </span>
      </Link>

      {/* Search bar (only shows after scroll / on inner pages — hide on hero) */}
      <div
        className="search-input-wrap"
        style={{ display: scrolled ? "block" : "none" }}
      >
        <input
          type="search"
          className="search-input"
          placeholder="Encontre repositórios de código aberto"
          aria-label="Pesquisar repositórios"
        />
        <span className="search-icon" aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
      </div>

      {/* Right actions */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}
      >
        {/* Dark mode toggle */}
        <button
          className="icon-btn"
          onClick={() => setDark((d) => !d)}
          aria-label={dark ? "Mudar para modo claro" : "Mudar para modo escuro"}
        >
          {dark ? (
            /* sun */
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            /* moon */
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>

        {/* Help */}
        <button className="icon-btn" aria-label="Ajuda">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
            <line
              x1="12"
              y1="17"
              x2="12.01"
              y2="17"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
