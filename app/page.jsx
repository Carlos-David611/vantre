import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Recognition from "@/components/Recognition";
import Showreel from "@/components/Showreel";
import Process from "@/components/Process";
import Expertise from "@/components/Expertise";
import Testimonials from "@/components/Testimonials";
import CaseStudy from "@/components/CaseStudy";
import Pricing from "@/components/Pricing";
import Team from "@/components/Team";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { contact, faqs, members, services, siteUrl } from "@/lib/data";
import { ld, pageMeta, studioId } from "@/lib/seo";

const description =
  "Vantre è uno studio di design indipendente a Milano. Brand identity, product design, siti web e motion per brand che non vogliono confondersi con gli altri.";

export const metadata = pageMeta({
  title: "Studio di design a Milano: branding, prodotto e web — VANTRE®",
  absolute: true,
  description,
  path: "/",
});

// Structured data: tells search engines who the studio is, where it is and what it does.
// When the real social profiles exist, add them here: sameAs: ["https://…", …]
const studio = {
  "@type": "ProfessionalService",
  "@id": studioId,
  name: "Vantre Studio",
  alternateName: "VANTRE®",
  description,
  url: siteUrl,
  logo: `${siteUrl}/icone/icon-512.png`,
  image: `${siteUrl}/immagini/anteprima-social.jpg`,
  email: contact.email,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Tortona 31",
    postalCode: "20144",
    addressLocality: "Milano",
    addressRegion: "MI",
    addressCountry: "IT",
  },
  areaServed: { "@type": "Country", name: "Italia" },
  founder: { "@type": "Person", name: members[0].name, jobTitle: members[0].role },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servizi",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.items.join(", ") },
    })),
  },
};
const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "VANTRE®",
  alternateName: "Vantre Studio",
  inLanguage: "it-IT",
  publisher: { "@id": studioId },
};
const faqPage = {
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Projects />
        <Clients />
        <Services />
        <Recognition />
        {/* Process slides over the showreel */}
        <div className="reel-cover">
          <Showreel />
          <Process />
        </div>
        <Expertise />
        {/* CaseStudy slides over the testimonials */}
        <div className="testi-cover">
          <Testimonials />
          <CaseStudy />
        </div>
        <Pricing />
        <Team />
        <Faq />
      </main>
      <Footer />
      <script {...ld(studio, website, faqPage)} />
    </>
  );
}
