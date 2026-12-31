import { Footer } from "@/components/layout/footer";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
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
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
