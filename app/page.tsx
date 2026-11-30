import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import FloatingActions from "@/components/UI/FloatingActions";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LanguageProvider from "@/components/UI/LanguageProvider";
import ScrollToTop from "@/components/UI/ScrollToTop";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import { siteConfig } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image:
    "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=82",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Str. Industriala 2",
    addressLocality: "Drochia",
    addressCountry: "MD"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.map.lat,
    longitude: siteConfig.map.lng
  },
  hasMap: siteConfig.map.shareUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00"
    }
  ],
  priceRange: "MDL"
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
        }}
      />
      <LanguageProvider>
        <Header />
        <main>
          <Hero />
          <Services />
          <WhyUs />
          <Gallery />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
        <ScrollToTop />
      </LanguageProvider>
    </>
  );
}
