import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ongoing Initiatives",
  description:
    "Edignite's ongoing initiatives — free mentorship, creative arts, online sessions, celebrations, school admissions support, and distribution drives for underprivileged children in Surat, Gujarat.",
  keywords: [
    "Edignite initiatives",
    "free education Surat",
    "mentorship underprivileged children",
    "school admission NGO",
    "creative arts children Gujarat",
    "distribution drives Surat",
  ],
  alternates: {
    canonical: "https://edignitengo.org/initiatives",
  },
  openGraph: {
    title: "Ongoing Initiatives — Edignite NGO",
    description:
      "From mentorship and creative arts to school admissions and distribution drives, see the work Edignite does regularly for children in Surat.",
    url: "https://edignitengo.org/initiatives",
    type: "website",
  },
};

export default function InitiativesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
