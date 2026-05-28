import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore Edignite's programs — free mentorship, creative arts, online sessions, school admissions support, and distribution drives for underprivileged children in Surat, Gujarat.",
  keywords: [
    "Edignite programs",
    "free education programs Surat",
    "mentorship underprivileged children",
    "school admission NGO",
    "creative arts program Gujarat",
    "NGO programs India",
  ],
  alternates: {
    canonical: "https://edignitengo.org/programs",
  },
  openGraph: {
    title: "Our Programs — Edignite NGO",
    description:
      "From mentorship and creative arts to online sessions and school admissions, Edignite runs 7+ programs empowering 500+ children in Surat.",
    url: "https://edignitengo.org/programs",
    type: "website",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
