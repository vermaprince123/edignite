import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Be the Spark, Edignite's free life skills mentoring programme for students, is now open to volunteer mentors and schools.",
  keywords: [
    "Edignite programmes",
    "mentorship programme Surat",
    "mentorship underprivileged children",
    "Be the Spark",
    // "Each One Teach One", // TODO: Uncomment when the Each One Teach One programme details have been decided
    "NGO programmes India",
  ],
  alternates: {
    canonical: "https://edignitengo.org/programs",
  },
  openGraph: {
    title: "Our Programmes — Edignite NGO",
    description:
      "Be the Spark is now open to volunteer mentors and schools.",
    url: "https://edignitengo.org/programs",
    type: "website",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
