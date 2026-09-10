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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,500;1,6..72,600&family=Public+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
