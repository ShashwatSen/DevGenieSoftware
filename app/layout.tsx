import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE, seo } from "../content/seo";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const head = Sora({ subsets: ["latin"], variable: "--font-head" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${seo[""][0]} | Dev Genie`, template: "%s | Dev Genie" },
  description: seo[""][1],
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Dev Genie Software",
  url: SITE,
  logo: `${SITE}/logo.png`,
  telephone: "+91-9717778537",
  foundingDate: "2001",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before first paint, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className={`${body.variable} ${head.variable} font-sans`}>
        <a
          href="#main"
          className="btn sr-only z-[60] focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
        />
      </body>
    </html>
  );
}
