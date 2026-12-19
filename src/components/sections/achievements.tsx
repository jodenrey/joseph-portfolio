import { Award, GraduationCap, Trophy } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import { CaseStudy } from "@/components/projects/case-study";

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="wrap split">
        <SectionHeader eyebrow="05 / Recognition" title="Achievements" />
        <ul className="awards">
          {siteConfig.achievements.map((item, i) => {
            const Icon =
              [Trophy, Award, GraduationCap, Award, Trophy][i] ?? Award;
            const project =
              "project" in item &&
              siteConfig.projects.find((p) => p.id === item.project);
            return (
              <li key={item.title} data-reveal>
                <Icon size={23} />
                <div>
                  <h3>{item.title}</h3>
                  {project ? (
                    <CaseStudy project={project} label={item.detail} />
                  ) : (
                    <p>{item.detail}</p>
                  )}
                </div>
                <span className="mono">{item.year}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
