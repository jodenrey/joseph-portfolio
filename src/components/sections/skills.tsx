"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Database,
  Layers3,
  Server,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import { SkillIcon } from "./skill-icon";

const icons = [Layers3, Server, Database, Cloud, BrainCircuit];

export function Skills() {
  const [selected, setSelected] = useState(0);
  const active = siteConfig.skillGroups[selected];
  return (
    <section id="skills" className="section skills-section">
      <div className="wrap">
        <SectionHeader eyebrow="04 / Expertise" title="Technical skills" />
        <div className="skills-grid">
          <div
            className="skill-selector"
            role="group"
            aria-label="Explore skills"
          >
            {siteConfig.skillGroups.map((group, i) => {
              const GroupIcon = icons[i] ?? Layers3;
              return (
                <button
                  key={group.category}
                  aria-pressed={selected === i}
                  aria-controls="skill-panel"
                  onClick={() => setSelected(i)}
                >
                  <GroupIcon size={21} /> {group.category}{" "}
                  <ArrowUpRight size={18} />
                </button>
              );
            })}
          </div>
          <div
            className="skill-panel"
            id="skill-panel"
            aria-live="polite"
            aria-atomic="true"
            data-reveal
          >
            <div key={selected}>
              <h3>{active.category}</h3>
              <ul className="skill-list">
                {active.items.map((item) => (
                  <li key={item}>
                    <SkillIcon name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
