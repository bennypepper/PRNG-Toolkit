import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap"
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prng-toolkit.vercel.app"),
  title: "PRNG Toolkit: The Science of Chaos",
  description:
    "Interactive pseudo-random number generator simulation, Marsaglia 3D lattice visualizer, and NIST SP 800-22 statistical hypothesis testing suite.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "PRNG Toolkit: The Science of Chaos",
    description:
      "Simulate 7 classical and modern PRNG algorithms, inspect 2D noise and 3D Marsaglia hyperplanes, and run NIST SP 800-22 statistical hypothesis tests.",
    url: "https://prng-toolkit.vercel.app",
    siteName: "PRNG Toolkit",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "PRNG Toolkit: The Science of Chaos",
    description:
      "Interactive PRNG simulation, 3D Marsaglia lattice visualizer, and NIST SP 800-22 statistical testing suite."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${publicSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("prng-theme");if(t==="dark"){document.documentElement.classList.add("dark");}var l=localStorage.getItem("prng-lang");if(l==="id"||l==="en"){document.documentElement.lang=l;}}catch(e){}})();`
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
