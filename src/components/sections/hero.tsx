import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Mouse,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { HeroSculpture } from "@/components/three/hero-sculpture";

export function Hero() {
  const parts = siteConfig.fullName.split(" ");
  const surname = parts.pop();
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-name">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <a href="#contact" className="availability">
            <i />
            {siteConfig.availability}
          </a>
          <h1 id="hero-name">
            <span>{parts.join(" ")}</span>{" "}
            <span>
              {surname}
              <span className="period" aria-hidden="true">
                .
              </span>
            </span>
          </h1>
          <p className="hero-role">{siteConfig.role}</p>
          <p className="hero-description">{siteConfig.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View projects <ArrowUpRight size={19} />
            </a>
            <a href="#contact" className="button button-outline">
              Get in touch <Mail size={17} />
            </a>
          </div>
          <div className="hero-meta">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joseph on GitHub"
            >
              <Github size={21} />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joseph on LinkedIn"
            >
              <Linkedin size={21} />
            </a>
            <a href={siteConfig.socials.email} aria-label="Email Joseph">
              <Mail size={21} />
            </a>
            <span>
              <MapPin size={16} /> {siteConfig.location}
            </span>
          </div>
        </div>
        <HeroSculpture />
        <a className="scroll-link mono" href="#projects">
          <Mouse size={18} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
