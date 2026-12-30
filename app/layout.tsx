import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { FloatingContactButton } from "@/components/ui/FloatingContactButton";
import {
  ADDRESS_FULL,
  ADDRESS_STREET,
  BUSINESS_HOURS,
  EMAIL,
  GOOGLE_MAPS_URL,
  PHONE_DISPLAY,
} from "@/lib/contactInfo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: ADDRESS_STREET,
  addressLocality: "Atan-Ota",
  addressRegion: "Ogun State",
  addressCountry: "NG",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EngineeringService"],
  "@id": "https://teywetventures.com/#business",
  name: "TEYWET VENTURES",
  url: "https://teywetventures.com",
  logo: "https://teywetventures.com/icon/64",
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  address: postalAddress,
  hasMap: GOOGLE_MAPS_URL,
  description: `Engineering, fabrication, construction, and technical training at ${ADDRESS_FULL}. ${BUSINESS_HOURS}`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
      description: "TETA Practicals",
    },
  ],
  areaServed: [
    { "@type": "AdministrativeArea", name: "Ogun State" },
    { "@type": "AdministrativeArea", name: "Lagos" },
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "West Africa" },
  ],
  department: {
    "@type": "EducationalOrganization",
    name: "Teywet Engineering & Technical Academy",
    url: "https://teywetventures.com/teta",
    address: postalAddress,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_DISPLAY,
    email: EMAIL,
    contactType: "customer service",
    areaServed: "NG",
    availableLanguage: ["English"],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://teywetventures.com"),
  title: {
    default:
      "TEYWET VENTURES | Designs, Engineering, Training & Welding Fabrication",
    template: "%s | TEYWET VENTURES",
  },
  description:
    "Industrial engineering, technical services, and practical skills training for Africa and international markets.",
  applicationName: "TEYWET VENTURES",
  icons: {
    icon: [
      { url: "/icon/32", sizes: "32x32", type: "image/png" },
      { url: "/icon/64", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        {children}
        <FloatingContactButton />
      </body>
    </html>
  );
}
