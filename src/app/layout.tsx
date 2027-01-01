import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diego Vega",
  description: "Portafolio de ciencia de datos e IA de Diego Vega. Sitio en construcción.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="mx-auto max-w-reading px-5 py-8">
          <header className="mb-12">
            <Link href="/" className="inline-block py-1">
              Diego Vega
            </Link>
          </header>
          <main>{children}</main>
        </div>
        {/* Their scripts are served by Vercel under /_vercel, so they only exist there */}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
