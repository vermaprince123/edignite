import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from Edignite NGO's events, programs, and celebrations — moments of learning, joy, and transformation from Surat, Gujarat.",
  keywords: [
    "Edignite gallery",
    "NGO events photos",
    "education NGO photos India",
    "Surat NGO events",
  ],
  alternates: {
    canonical: "https://edignitengo.org/gallery",
  },
  openGraph: {
    title: "Gallery — Edignite NGO",
    description:
      "A visual journey through Edignite's events, programs, and the lives we've touched in Surat, Gujarat.",
    url: "https://edignitengo.org/gallery",
    type: "website",
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
