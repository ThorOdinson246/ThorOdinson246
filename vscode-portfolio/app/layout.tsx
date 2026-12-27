import type { Metadata } from "next";
import { JetBrains_Mono, Kalam, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeManager } from "@/components/ThemeManager";

// The font my real desktop uses everywhere (Waybar, kitty, menus, lock screen).
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jetbrains",
});

// Pencil handwriting for the sketchbook easter egg: Kalam for readable body/UI,
// Caveat for looser hand-lettered display and captions.
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-kalam",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mukeshpoudel.com.np"),
  title: "Mukesh Poudel",
  description:
    "Mukesh Poudel — Researcher, software and ML/AI engineer working on efficient deep learning and computer vision. Explore my research, projects, and publications.",
  keywords: [
    "Mukesh Poudel",
    "Software Engineer",
    "Artificial Intelligence",
    "Efficient Deep Learning",
    "Computer Vision",
    "Research",
    "Portfolio",
    "Machine Learning",
  ],
  authors: [{ name: "Mukesh Poudel" }],
  openGraph: {
    title: "Mukesh Poudel",
    description:
      "Researcher, software and ML/AI engineer working on efficient deep learning and computer vision.",
    url: "https://mukeshpoudel.com.np",
    siteName: "Mukesh Poudel",
    images: [{ url: "/images/me.jpg", width: 500, height: 500, alt: "Mukesh Poudel" }],
    type: "website",
  },
};

// Structured data so search engines can associate the name, site, and profiles
// (helps knowledge-panel / sitelinks eligibility).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://mukeshpoudel.com.np/#person",
      name: "Mukesh Poudel",
      url: "https://mukeshpoudel.com.np",
      jobTitle: "Researcher, Software and ML/AI Engineer",
      sameAs: [
        "https://github.com/ThorOdinson246",
        "https://www.linkedin.com/in/mukesh-poudel-246mp",
        "https://scholar.google.com/citations?user=0jDDwToAAAAJ",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://mukeshpoudel.com.np/#website",
      name: "Mukesh Poudel",
      url: "https://mukeshpoudel.com.np",
      author: { "@id": "https://mukeshpoudel.com.np/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${jetbrains.variable} ${kalam.variable} ${caveat.variable}`}>
      <body className="h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeManager />
        {children}
      </body>
    </html>
  );
}
