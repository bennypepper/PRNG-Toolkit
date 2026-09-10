import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRNG Toolkit: The Science of Chaos",
  description:
    "Simulasi komputasi dan audit statistik menyeluruh terhadap algoritma Pseudo-Random Number Generator (NIST SP 800-22)."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
