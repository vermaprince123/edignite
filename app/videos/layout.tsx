import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Watch videos from Edignite NGO — sessions, events, and stories of impact from our programs in Surat, Gujarat.",
  keywords: [
    "Edignite videos",
    "NGO video Surat",
    "education videos India",
    "Edignite YouTube",
  ],
  alternates: {
    canonical: "https://edignitengo.org/videos",
  },
  openGraph: {
    title: "Videos — Edignite NGO",
    description:
      "Watch sessions, events, and stories of impact from Edignite NGO's programs in Surat, Gujarat.",
    url: "https://edignitengo.org/videos",
    type: "website",
  },
};

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
