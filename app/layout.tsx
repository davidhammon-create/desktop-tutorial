import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { chapters } from "@/content";
import "./globals.css";

export const metadata: Metadata = {
  title: "KI Leitfaden",
  description: "Vom Nullpunkt zum Profi: das interaktive Handbuch für KI, Prompten, GitHub, APIs und lokale Modelle.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <ThemeProvider>
          <AppShell chapters={chapters}>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
