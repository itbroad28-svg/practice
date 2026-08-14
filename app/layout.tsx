import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Physiotherapy & Rehabilitation in Rawalpindi`,
    template: `%s | ${site.name}`,
  },
  description:
    "Mediplex Health Care Centre offers personalized, evidence-based physiotherapy and rehabilitation for musculoskeletal, neurological, and chronic conditions in Rawalpindi, Pakistan.",
  openGraph: {
    title: site.name,
    description: "Personalized, evidence-based physiotherapy and rehabilitation in Rawalpindi.",
    url: site.url,
    siteName: site.name,
    images: ["/brand/logo.svg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: "Personalized, evidence-based physiotherapy and rehabilitation in Rawalpindi.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: site.name,
  image: `${site.url}/brand/logo.svg`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "8-A Gulzar-e-Quaid Main Road, Gulzar e Quaid",
    addressLocality: "Rawalpindi",
    addressCountry: "PK",
  },
  url: site.url,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "23:00" },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "23:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppBubble />
      </body>
    </html>
  );
}
