import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/salon/ThemeProvider";

// Font configurations
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// Business Information (NAP - Name, Address, Phone)
const BUSINESS_INFO = {
  name: "Salon Perimeter",
  description: "Premium unisex beauty salon in Chikkalsandra, Bangalore. Expert bridal makeup, hair styling, skin glow treatments & men's grooming. Book online now!",
  address: {
    street: "Above SBI Bank, Chikkalsandra Main Road",
    city: "Bangalore",
    state: "Karnataka",
    postalCode: "560061",
    country: "India"
  },
  phone: "+91 94829 67409",
  whatsapp: "+919482967409",
  instagram: "@salonperimeter",
  coordinates: {
    lat: 12.9063,
    lng: 77.5857
  },
  hours: {
    weekdays: "10:00 AM - 8:00 PM",
    sunday: "10:00 AM - 6:00 PM"
  },
  rating: 4.2,
  reviewCount: 186
};

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://salon-perimeter.vercel.app"),
  title: {
    default: "Salon Perimeter | Best Unisex Beauty Salon in Chikkalsandra, Bangalore",
    template: "%s | Salon Perimeter – Premium Salon in Chikkalsandra"
  },
  description: BUSINESS_INFO.description,
  keywords: [
    "beauty salon near me",
    "salon in Chikkalsandra",
    "bridal makeup Bangalore",
    "hair salon Bangalore",
    "unisex salon Chikkalsandra",
    "facial near me",
    "hair spa Bangalore",
    "mehndi artist Bangalore",
    "nail art salon",
    "men's grooming salon",
    "Salon Perimeter",
    "beauty parlor Bangalore"
  ],
  authors: [{ name: "Salon Perimeter Team" }],
  creator: "Salon Perimeter",
  publisher: "Salon Perimeter",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadata: {
    "geo.region": "IN-KA",
    "geo.placename": "Chikkalsandra, Bangalore",
    "geo.position": `${BUSINESS_INFO.coordinates.lat};${BUSINESS_INFO.coordinates.lng}`,
    "ICBM": `${BUSINESS_INFO.coordinates.lat}, ${BUSINESS_INFO.coordinates.lng}`
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://salon-perimeter.vercel.app",
    siteName: "Salon Perimeter",
    title: "Salon Perimeter | Premium Unisex Beauty Salon in Chikkalsandra, Bangalore",
    description: BUSINESS_INFO.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Salon Perimeter - Premium Beauty Salon in Chikkalsandra, Bangalore"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Salon Perimeter | Premium Beauty Salon in Chikkalsandra",
    description: BUSINESS_INFO.description,
    images: ["/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: "https://salon-perimeter.vercel.app"
  }
};

// JSON-LD Schema for Local Business
const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": "https://salon-perimeter.vercel.app/#organization",
  "name": BUSINESS_INFO.name,
  "alternateName": "Salon Perimeter Chikkalsandra",
  "description": BUSINESS_INFO.description,
  "url": "https://salon-perimeter.vercel.app",
  "telephone": BUSINESS_INFO.phone,
  "email": "info@salonperimeter.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": BUSINESS_INFO.address.street,
    "addressLocality": BUSINESS_INFO.address.city,
    "addressRegion": BUSINESS_INFO.address.state,
    "postalCode": BUSINESS_INFO.address.postalCode,
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": BUSINESS_INFO.coordinates.lat,
    "longitude": BUSINESS_INFO.coordinates.lng
  },
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_INFO.coordinates.lat,
      "longitude": BUSINESS_INFO.coordinates.lng
    },
    "geoRadius": "10000"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:00",
      "closes": "18:00"
    }
  ],
  "priceRange": "₹₹",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": BUSINESS_INFO.rating,
    "reviewCount": BUSINESS_INFO.reviewCount,
    "bestRating": "5",
    "worstRating": "1"
  },
  "image": [
    "https://salon-perimeter.vercel.app/salon-interior.jpg",
    "https://salon-perimeter.vercel.app/bridal-makeup.jpg",
    "https://salon-perimeter.vercel.app/hair-styling.jpg"
  ],
  "sameAs": [
    "https://www.instagram.com/salonperimeter",
    "https://www.facebook.com/salonperimeter"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Beauty Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Hair Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Haircut & Styling",
              "description": "Professional haircut and styling by expert stylists"
            },
            "price": "350",
            "priceCurrency": "INR"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hair Spa & Keratin",
              "description": "Deep conditioning hair spa and keratin treatment"
            },
            "price": "1800",
            "priceCurrency": "INR"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Bridal Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bridal Makeup",
              "description": "Complete bridal makeup package for your special day"
            },
            "price": "5500",
            "priceCurrency": "INR"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Skin & Beauty",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Facial & Skin Glow",
              "description": "Premium facial treatment for glowing skin"
            },
            "price": "1200",
            "priceCurrency": "INR"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mehndi & Nail Art",
              "description": "Beautiful mehndi designs and creative nail art"
            },
            "price": "800",
            "priceCurrency": "INR"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Men's Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Men's Grooming",
              "description": "Complete grooming package for men"
            },
            "price": "450",
            "priceCurrency": "INR"
          }
        ]
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Priya Sharma"
      },
      "reviewBody": "Amazing bridal makeup! The team at Salon Perimeter made my wedding day absolutely perfect. Highly recommend for anyone in Bangalore looking for quality beauty services."
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Anjali Reddy"
      },
      "reviewBody": "Best salon in Chikkalsandra! Great service, professional staff, and reasonable prices. My go-to place for all beauty treatments."
    }
  ]
};

// Breadcrumb Schema
const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://salon-perimeter.vercel.app"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://salon-perimeter.vercel.app/#services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Book Appointment",
      "item": "https://salon-perimeter.vercel.app/#booking"
    }
  ]
};

// WebSite Schema for search actions
const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Salon Perimeter",
  "url": "https://salon-perimeter.vercel.app",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://salon-perimeter.vercel.app/?search={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdLocalBusiness),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdBreadcrumb),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdWebSite),
          }}
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Theme Color */}
        <meta name="theme-color" content="#E91E63" />
        <meta name="msapplication-TileColor" content="#E91E63" />
        {/* Geo Tags for Local SEO */}
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Chikkalsandra, Bangalore" />
        <meta name="geo.position" content={`${BUSINESS_INFO.coordinates.lat};${BUSINESS_INFO.coordinates.lng}`} />
        <meta name="ICBM" content={`${BUSINESS_INFO.coordinates.lat}, ${BUSINESS_INFO.coordinates.lng}`} />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
