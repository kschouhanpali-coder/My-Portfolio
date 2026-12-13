import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

const siteTitle = "Kritesh Singh Chouhan | AI/ML Engineer & Generative AI Developer";
const siteDescription =
  "Portfolio of Kritesh Singh Chouhan — B.Tech AI & ML student (9.09/10 CGPA) building production Generative AI applications, RAG pipelines, multi-agent systems, and Python tools.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://kritesh-ai-portfolio.vercel.app"
  ),
  title: {
    default: siteTitle,
    template: "%s | Kritesh Singh Chouhan",
  },
  description: siteDescription,
  keywords: [
    "Kritesh Singh Chouhan",
    "AI ML Engineer",
    "Generative AI Developer",
    "Python Developer",
    "RAG Pipelines",
    "Multi-Agent AI",
    "LangChain",
    "LangGraph",
    "Portfolio",
    "JIET Jodhpur",
  ],
  authors: [{ name: "Kritesh Singh Chouhan", url: "https://github.com/kschouhanpali-coder" }],
  creator: "Kritesh Singh Chouhan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: siteTitle,
    description: siteDescription,
    siteName: "Kritesh Singh Chouhan — AI/ML Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body className="min-h-screen antialiased selection:bg-blue-500/20">
        {children}
      </body>
    </html>
  );
}
