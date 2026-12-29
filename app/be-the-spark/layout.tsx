import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Be the Spark - Life Skills Mentoring Programme",
  description:
    "Become a volunteer mentor or enrol your school in Be the Spark, Edignite's free life skills mentoring programme for students from Grade 6 and up. Online, and offline in Surat.",
  keywords: [
    "Be the Spark",
    "volunteer mentor India",
    "life skills mentoring programme",
    "mentoring programme for schools",
    "volunteer mentor Surat",
    "Tushar Patel mentor",
  ],
  alternates: {
    canonical: "https://edignitengo.org/be-the-spark",
  },
  openGraph: {
    title: "Be the Spark — Edignite NGO",
    description:
      "Ignite the fire within every student. Become a mentor or enrol your school in our free life skills mentoring programme.",
    url: "https://edignitengo.org/be-the-spark",
    type: "website",
  },
};

export default function BeTheSparkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
