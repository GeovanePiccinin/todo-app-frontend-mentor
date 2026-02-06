import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./styles/globals.css";
import Background from "./components/layout/Background";

export const metadata: Metadata = {
  title: "Todo App",
  description: "Frontend Mentor Todo App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--background)] transition-colors">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Background />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
