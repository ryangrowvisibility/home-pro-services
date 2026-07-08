import Script from "next/script";
import Masthead from "./components/Masthead";
import Cover from "./components/Cover";
import Lede from "./components/Lede";
import PullQuote from "./components/PullQuote";
import Services from "./components/Services";
import Procedure from "./components/Procedure";
import Coverage from "./components/Coverage";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Colophon from "./components/Colophon";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Home Pro Services",
  telephone: "+1-209-250-9594",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Central Valley, California" },
    { "@type": "City", name: "Sacramento" },
    { "@type": "City", name: "Turlock" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "1",
  },
  description:
    "Central Valley home services: pressure washing, gutter cleaning and repair, air-duct cleaning, and window leak diagnostics.",
};

export default function Page() {
  return (
    <>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Masthead />
      <main className="flex-1">
        <Cover />
        <Lede />
        <PullQuote />
        <Services />
        <Procedure />
        <Coverage />
        <Faq />
        <Contact />
      </main>
      <Colophon />
    </>
  );
}
