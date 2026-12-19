"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import {
  CaseStudy,
  ProjectLinks,
  StackTags,
} from "@/components/projects/case-study";
import { ProjectArt } from "@/components/projects/project-art";

const filters = [
  { value: "all", label: "All work" },
  { value: "product", label: "Products" },
  { value: "enterprise", label: "Enterprise" },
  { value: "tools", label: "Tools" },
] as const;
const categoryNames = {
  product: "PRODUCT DEVELOPMENT",
  enterprise: "ENTERPRISE APPLICATION",
  tools: "TOOLS & AUTOMATION",
};

export function Projects() {
  const [filter, setFilter] =
    useState<(typeof filters)[number]["value"]>("all");
  const [expanded, setExpanded] = useState(false);
  const projects = siteConfig.projects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  const featured = projects.filter((p) => p.preview.kind !== "workflow");
  const other = projects.filter((p) => p.preview.kind === "workflow");
  const showOther = expanded || filter !== "all";
  return (
    <section id="projects" className="section projects-section">
      <div className="wrap">
        <div className="section-heading-row">
          <SectionHeader eyebrow="01 / Portfolio" title="Selected projects" />
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="project-toolbar">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item.value}
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
                <span>
                  {item.value === "all"
                    ? siteConfig.projects.length
                    : siteConfig.projects.filter(
                        (p) => p.category === item.value,
                      ).length}
                </span>
              </button>
            ))}
          </div>
          <span className="mono project-count" aria-live="polite">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>
        {featured.length > 0 && (
          <div className="projects-grid" key={filter}>
            {featured.map((project, index) => (
              <article
                className="project-card"
                id={project.id}
                key={project.id}
                data-reveal
                data-lead={index === 0 && featured.length % 2 === 1}
              >
                <div className="preview">
                  <ProjectArt project={project} />
                </div>
                <div className="project-copy">
                  <p className="mono">{categoryNames[project.category]}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <StackTags project={project} />
                  <div className="card-actions">
                    <CaseStudy project={project} />
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        {other.length > 0 && (
          <>
            {filter === "all" && (
              <button
                type="button"
                className="button button-outline all-projects-button"
                aria-expanded={expanded}
                aria-controls="more-projects"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded
                  ? "Hide project archive"
                  : `Explore ${other.length} more projects`}
                <ArrowDown size={16} className={expanded ? "rotate-180" : ""} />
              </button>
            )}
            <div
              id="more-projects"
              hidden={!showOther}
              className="project-archive"
            >
              {other.map((project) => (
                <article
                  className="archive-row"
                  key={project.id}
                  id={project.id}
                >
                  <div>
                    <span className="section-kicker">
                      {categoryNames[project.category]}
                    </span>
                    <h3>{project.title}</h3>
                  </div>
                  <div>
                    <p>{project.description}</p>
                    <StackTags project={project} />
                    <div className="archive-actions">
                      <CaseStudy project={project} />
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
