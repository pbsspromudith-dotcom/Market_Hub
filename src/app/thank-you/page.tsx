import type { Metadata } from "next";
import ThankYouView from "@/components/ThankYouView";

export const metadata: Metadata = {
  title: "Thank You | Free Ad Published | HitAds.ca",
  description:
    "Thank you for publishing your free classified ad on HitAds.ca. Manage your listing, view your ad, or post another free ad across Canada.",
  alternates: {
    canonical: "https://hitads.ca/thank-you",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Thank You | Free Ad Published | HitAds.ca",
    description:
      "Your free classified ad has been published on HitAds.ca.",
    url: "https://hitads.ca/thank-you",
    type: "website",
  },
};

export default function ThankYouPage() {
  return <ThankYouView />;
}
