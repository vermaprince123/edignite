import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Edignite's upcoming mentorship programmes for underprivileged children in Surat, Gujarat — Be the Spark and Each One Teach One.",
  keywords: [
    "Edignite programmes",
    "mentorship programme Surat",
    "mentorship underprivileged children",
    "Be the Spark",
    "Each One Teach One",
    "NGO programmes India",
  ],
  alternates: {
    canonical: "https://edignitengo.org/programs",
  },
  openGraph: {
    title: "Our Programmes — Edignite NGO",
    description:
      "Be the Spark and Each One Teach One: mentorship programmes for children in Surat, coming soon from Edignite.",
    url: "https://edignitengo.org/programs",
    type: "website",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
