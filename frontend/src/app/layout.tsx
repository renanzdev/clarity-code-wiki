import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "Clarity — Wiki de Código",
  description:
    "Uma nova perspetiva sobre desenvolvimento para a era dos agentes. Documentação gerada automaticamente, sempre atualizada.",
  openGraph: {
    title: "Clarity — Wiki de Código",
    description:
      "Documentação automática, interativa e impulsionada pelos melhores LLMs. Totalmente open-source.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /*
     * IMPORTANT: `dark-theme` class on <body> activates all --mat-sys-* dark tokens.
     * The Navbar component toggles this class client-side when the user
     * switches themes. We default to dark here to match the original site.
     */
    <html lang="pt" suppressHydrationWarning>
      <head />
      <body className="dark-theme">
        <Navbar />
        <main style={{ paddingTop: "var(--app-bar-height)" }}>{children}</main>
        <CookieBanner />
      </body>
    </html>
  );
}
