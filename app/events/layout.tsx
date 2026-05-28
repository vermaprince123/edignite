import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Stay updated on Edignite NGO's upcoming and past events — workshops, webinars, celebrations, and community programs in Surat, Gujarat.",
  keywords: [
    "Edignite events",
    "NGO events Surat",
    "upcoming NGO events Gujarat",
    "education events India",
    "community events NGO",
  ],
  alternates: {
    canonical: "https://edignitengo.org/events",
  },
  openGraph: {
    title: "Events — Edignite NGO",
    description:
      "Discover upcoming and past events hosted by Edignite NGO in Surat, Gujarat — workshops, webinars, and community celebrations.",
    url: "https://edignitengo.org/events",
    type: "website",
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
