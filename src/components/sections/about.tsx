import Image from "next/image";
import profileImage from "../../../public/images/profile.png";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import { GitHubActivity } from "./github-activity";

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="wrap">
        <SectionHeader eyebrow="03 / About me" title="Behind the code" />
        <div className="about-grid">
          <div className="portrait-frame" data-reveal>
            <Image
              src={profileImage}
              alt="Joseph Dennis Reyes by the waterfront"
              fill
              sizes="(max-width: 700px) 90vw, (max-width: 1200px) 35vw, 465px"
              className="portrait"
            />
            <span className="portrait-label">
              <MapPin size={16} />
              {siteConfig.location}
            </span>
          </div>
          <div className="about-copy" data-reveal>
            <h3>Hi, I’m Joseph.</h3>
            {siteConfig.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Away from the keyboard, I’m usually watching a film, playing a
              game, exploring somewhere new, or finding a good cup of coffee.
            </p>
            <a href="#contact" className="text-link">
              Say hello <ArrowUpRight size={17} />
            </a>
          </div>
          <a className="about-note" href="#achievements" data-reveal>
            <span>
              <span className="mono">
                <GraduationCap size={17} /> BS Computer Science
              </span>
              <span className="note-detail">STI College · 2025</span>
            </span>
            <strong>
              Cum Laude <ArrowUpRight size={19} />
            </strong>
          </a>
        </div>
        <GitHubActivity />
      </div>
    </section>
  );
}
