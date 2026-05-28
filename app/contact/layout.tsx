import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Edignite NGO. Reach us at edignitengo@gmail.com or +91-7984844099. Based in Surat, Gujarat, India.",
  keywords: [
    "contact Edignite",
    "NGO contact Surat",
    "reach Edignite NGO",
    "Edignite email phone",
  ],
  alternates: {
    canonical: "https://edignitengo.org/contact",
  },
  openGraph: {
    title: "Contact Edignite NGO",
    description:
      "Reach out to Edignite NGO in Surat, Gujarat. We'd love to hear from you — whether you want to volunteer, donate, or collaborate.",
    url: "https://edignitengo.org/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
