import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Stack } from "@/components/sections/stack";
import { Work } from "@/components/sections/work";
import { site } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.brand,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.github,
  sameAs: [site.github],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: site.education.institution,
  },
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "PHP",
    "Go",
    "C++",
    "Next.js",
    "React",
    "Laravel",
    "Drogon",
    "Tailwind CSS",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, trusted structured data serialised at build time.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <main id="main">
        <Hero />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
    </>
  );
}
