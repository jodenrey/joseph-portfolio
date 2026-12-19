import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Achievements } from "@/components/sections/achievements";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";
import { Interactions } from "@/components/interaction";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    jobTitle: siteConfig.role,
    url: getSiteUrl()?.href,
    sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.experience[0].company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "STI College San Jose del Monte",
    },
    award: siteConfig.achievements.map((a) => a.title),
    knowsAbout: siteConfig.skillGroups.flatMap((group) => group.items),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <Interactions />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Skills />
      <Achievements />
      <Contact />
    </>
  );
}
