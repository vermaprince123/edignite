import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Edignite NGO — our mission to ignite education among underprivileged children in Surat, Gujarat, inspired by Dr. APJ Abdul Kalam's dream of an Educated India.",
  keywords: [
    "About Edignite",
    "NGO Mission",
    "Education charity Surat",
    "Dr Kalam Educated India",
    "NGO vision Gujarat",
  ],
  alternates: {
    canonical: "https://edignitengo.org/about",
  },
  openGraph: {
    title: "About Edignite NGO — Igniting Lives Through Education",
    description:
      "Edignite was founded in 2019 with the mission to provide free education and mentorship to underprivileged children in Surat, Gujarat.",
    url: "https://edignitengo.org/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
