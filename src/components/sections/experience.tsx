import { ArrowDownToLine, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";

export function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="wrap split">
        <div className="experience-intro">
          <SectionHeader eyebrow="02 / Career" title="Experience" />
          <a
            className="text-link"
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeDownloadFileName}
          >
            Download résumé <ArrowDownToLine size={16} />
          </a>
        </div>
        <div className="experience-list">
          {siteConfig.experience.map((item, i) => (
            <details
              className="experience-item"
              data-reveal
              key={item.company}
              open={i === 0}
            >
              <summary>
                <span className="timeline-dot" />
                <span className="experience-summary">
                  <span className="experience-period mono">
                    {item.period}
                    {i === 0 && <span className="current-label">CURRENT</span>}
                  </span>
                  <span className="experience-company">{item.company}</span>
                  <span className="experience-role">{item.role}</span>
                </span>
                <Plus className="experience-expand" size={20} />
              </summary>
              <div className="experience-details">
                <p className="experience-location">
                  {item.location}
                  {item.companyUrl && (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Company site ↗
                    </a>
                  )}
                </p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
