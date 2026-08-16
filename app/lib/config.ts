import type { Metadata } from "next";

export const BASE_URL = "https://www.dr-rabia.vercel.app";

const title = "Dr. Rabia Abid Mughal | Dermatologist in Gujranwala";
const description =
  "Consult Dr. Rabia Abid Mughal for evidence-based skin, hair, nail, and aesthetic dermatology care in Civil Lines, Gujranwala. Call or WhatsApp 0302 5555466.";
const ogImage = "/assets/og-image.png";

export const seoMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: title,
    template: "%s | Dr. Rabia Abid Mughal",
  },
  description,
  applicationName: "Dr. Rabia Abid Mughal Dermatologist",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  category: "Dermatology Clinic",
  keywords: [
    "Dr. Rabia Abid Mughal",
    "dermatologist Gujranwala",
    "skin specialist Gujranwala",
    "skin clinic Civil Lines Gujranwala",
    "acne treatment Gujranwala",
    "pigmentation treatment Gujranwala",
    "hair fall treatment Gujranwala",
    "aesthetic dermatologist Gujranwala",
  ],
  authors: [{ name: "Dr. Rabia Abid Mughal" }],
  creator: "Dr. Rabia Abid Mughal",
  publisher: "Dr. Rabia Abid Mughal",
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: BASE_URL,
    siteName: "Dr. Rabia Abid Mughal Dermatologist",
    title,
    description,
    images: [
      {
        url: ogImage,
        width: 1536,
        height: 1024,
        alt: "Dr. Rabia Abid Mughal, dermatologist in Gujranwala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};
