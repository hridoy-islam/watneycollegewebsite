import UnderDevelopment from "@/components/under-development";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accreditations",
  description:
    "Join our network of trusted partners and help us empower students across London and beyond.",
  keywords: [
    "Watney College",
    "partners",
    "affiliates",
    "education partners",
    "healthcare partners",
    "student support",
    "collaboration",
  ],
  openGraph: {
    title: "Accreditations and Awarding Bodies | Watney College",
    description:
      "Join our network of trusted partners and help us empower students across London and beyond.",
    url: "/partners/affiliate",
    siteName: "Watney College",
    images: [
      {
        url: "/logo.png", // Replace with actual image
        width: 1200,
        height: 630,
        alt: "Watney College Partners",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accreditations and Awarding Bodies | Watney College",
    description:
      "Join our network of trusted partners and help us empower students across London and beyond.",
    images: ["/logo.png"], // Replace with actual image
  },
  alternates: {
    canonical: "/partners/affiliate",
  },
};

// Section temporarily disabled. To re-enable, return <>{children}</> again.
export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <UnderDevelopment
      title="Accreditations"
      description="We are updating this section with the latest details on our accreditations and awarding bodies. Please check back soon."
    />
  );
}
