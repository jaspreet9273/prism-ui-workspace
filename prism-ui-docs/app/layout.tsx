import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
// @ts-ignore
import "../styles/globals.css";

export const metadata: Metadata = {
  title: { template: "%s — PrismUI", default: "PrismUI" },
  description:
    "Headless, accessible React component primitives. No styling opinions, infinite composability.",
  keywords: [
    "react",
    "components",
    "accessible",
    "headless",
    "typescript",
    "aria",
  ],
  authors: [{ name: "PrismUI Contributors" }],
  openGraph: {
    title: "PrismUI",
    description: "Headless, accessible React component primitives.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <div className="flex flex-1">
              <Sidebar />
              <main className="flex-1 min-w-0">
                <div className="mx-auto max-w-3xl px-6 py-10">{children}</div>
              </main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
