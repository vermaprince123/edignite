import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the dedicated team and volunteers behind Edignite NGO — the people working to ignite education and transform lives in Surat, Gujarat.",
  keywords: [
    "Edignite team",
    "NGO members Surat",
    "Edignite volunteers",
    "NGO founders Gujarat",
  ],
  alternates: {
    canonical: "https://edignitengo.org/members",
  },
  openGraph: {
    title: "Our Team — Edignite NGO",
    description:
      "Meet the passionate team behind Edignite NGO dedicated to bringing free education and mentorship to children in Surat, Gujarat.",
    url: "https://edignitengo.org/members",
    type: "website",
  },
};

export default function MembersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
