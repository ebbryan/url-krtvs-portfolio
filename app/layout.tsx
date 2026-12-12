import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

// Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://url-krtvs.vercel.app";
const NAME = "Earl Bura-ay";
const BRAND = "Url.Krtvs";
const DESCRIPTION =
  "UGC, reels and AI video editor in the Philippines helping brands sell products and local businesses get seen. See selected work and book a project.";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} | UGC, Reels & AI Video Editor`,
    template: `%s | ${BRAND}`,
  },
  description: DESCRIPTION,
  applicationName: BRAND,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  keywords: [
    "video editor Philippines",
    "UGC video editor",
    "reels editor",
    "AI video editor",
    "short-form video editing",
    "video editor for hire",
    "social media video editing",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND,
    title: `${BRAND} | UGC, Reels & AI Video Editor`,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} | UGC, Reels & AI Video Editor`,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // After adding your site in Google Search Console, paste its verification code here:
  // verification: { google: "your-code" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      alternateName: BRAND,
      jobTitle: "Video Editor",
      url: SITE_URL,
      address: { "@type": "PostalAddress", addressCountry: "PH" },
      knowsAbout: [
        "UGC video editing",
        "Short-form reels",
        "AI video editing",
        "Social media advertising",
      ],
      // sameAs: ["https://instagram.com/your-handle", "https://www.youtube.com/@your-channel"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND,
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
