import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description:
    "Join Edignite NGO as a volunteer in Surat, Gujarat. Help us provide free education, mentorship, and hope to underprivileged children. Make a real difference today.",
  keywords: [
    "volunteer NGO Surat",
    "volunteer Edignite",
    "join NGO Gujarat",
    "education volunteer India",
    "NGO volunteer opportunity",
  ],
  alternates: {
    canonical: "https://edignitengo.org/volunteer",
  },
  openGraph: {
    title: "Volunteer With Edignite NGO — Make a Difference",
    description:
      "Become a part of Edignite and help ignite the spark of education in underprivileged children in Surat, Gujarat.",
    url: "https://edignitengo.org/volunteer",
    type: "website",
  },
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
