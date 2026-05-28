import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "See the real-world impact of Edignite NGO — 500+ children mentored, 60+ online sessions, 20+ events, and growing. Empowering underprivileged kids in Surat, Gujarat since 2019.",
  keywords: [
    "Edignite impact",
    "NGO impact Surat",
    "children impacted NGO",
    "education statistics Gujarat",
    "social impact India",
  ],
  alternates: {
    canonical: "https://edignitengo.org/impact",
  },
  openGraph: {
    title: "Our Impact — Edignite NGO",
    description:
      "500+ children mentored, 60+ online sessions, and 20+ events. Discover the measurable difference Edignite is making in Surat, Gujarat.",
    url: "https://edignitengo.org/impact",
    type: "website",
  },
};

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
