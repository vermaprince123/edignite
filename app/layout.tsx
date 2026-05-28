import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { LanguageProvider } from "@/lib/language-context";
import { ScrollToTop } from "@/components/scroll-to-top";
import { HtmlLang } from "@/components/html-lang";
import { ngoInfo } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://edignitengo.org";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${ngoInfo.name} - Educational and Charitable Trust | Surat, Gujarat`,
    template: `%s | ${ngoInfo.name}`,
  },
  description: `${ngoInfo.name} - Igniting Lives through Education. Achieving Dr. Kalam's Mission 'Educated India'. Providing free education to underprivileged children in Surat, Gujarat.`,
  keywords: [
    "Edignite NGO",
    "Education NGO Surat",
    "Children Education",
    "Free Education",
    "Underprivileged Children",
    "Dr. Kalam Mission",
    "Educated India",
    "NGO Surat Gujarat",
    "Charitable Trust",
    "Non-profit Organization",
    "education charity India",
    "volunteer Surat",
    "NGO Gujarat",
  ],
  authors: [{ name: ngoInfo.name, url: BASE_URL }],
  creator: ngoInfo.name,
  publisher: ngoInfo.name,
  category: "Education, Non-profit",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: `${ngoInfo.name} - ${ngoInfo.tagline}`,
    description: ngoInfo.mission,
    type: "website",
    url: BASE_URL,
    siteName: ngoInfo.name,
    locale: "en_IN",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: `${ngoInfo.name} - Igniting Lives through Education`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ngoInfo.name} - ${ngoInfo.tagline}`,
    description: ngoInfo.mission,
    images: ["/logo.png"],
    creator: "@ed_ignite",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
  themeColor: "#3b82f6",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: ngoInfo.name,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
  },
  other: {
    "google-adsense-account": "ca-pub-6239232728067791",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: ngoInfo.name,
  alternateName: "Edignite NGO",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description: ngoInfo.mission,
  foundingDate: ngoInfo.founded,
  email: ngoInfo.email,
  telephone: ngoInfo.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Surat",
  },
  sameAs: [
    ngoInfo.instagram,
    ngoInfo.linkedin,
    ngoInfo.facebook,
  ],
  knowsAbout: [
    "Education",
    "Child Welfare",
    "Mentorship",
    "Underprivileged Children",
    "School Admissions",
  ],
  nonprofitStatus: "Nonprofit501c3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <HtmlLang />
            {children}
            <ScrollToTop />
            <Analytics />
            <SpeedInsights />
          </LanguageProvider>
        </ThemeProvider>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          strategy="afterInteractive"
        />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6239232728067791"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

