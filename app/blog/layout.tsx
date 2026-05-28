import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read stories, insights, and updates from Edignite NGO — covering education, child welfare, mentorship, and social impact in Surat, Gujarat.",
  keywords: [
    "Edignite blog",
    "NGO stories India",
    "education social impact",
    "child welfare blog",
    "underprivileged education stories",
  ],
  alternates: {
    canonical: "https://edignitengo.org/blog",
  },
  openGraph: {
    title: "Blog — Edignite NGO",
    description:
      "Stories of impact, education, and hope from Edignite NGO in Surat, Gujarat.",
    url: "https://edignitengo.org/blog",
    type: "website",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
