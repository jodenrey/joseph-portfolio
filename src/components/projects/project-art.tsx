import "./project-art.css";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { Project } from "@/config/site";

type Gallery = Extract<Project["preview"], { kind: "screenshot" }>;
const previewLabel = "Live site preview";

function Screenshots({ preview }: { preview: Gallery }) {
  const [active, setActive] = useState(0);
  const { images, portrait } = preview;
  const image = images[active];
  const hasControls = images.length > 1;
  return (
    <figure className="study-screenshot" data-portrait={portrait || undefined}>
      <div className="study-stage">
        <a
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full-size ${preview.label} ${image.name} in a new tab`}
        >
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes={portrait ? "260px" : "(max-width: 800px) 85vw, 685px"}
          />
          <Expand size={17} aria-hidden="true" />
        </a>
        {portrait && hasControls && (
          <>
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() =>
                setActive((active + images.length - 1) % images.length)
              }
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => setActive((active + 1) % images.length)}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      <figcaption>
        {hasControls && (
          <div role="group" aria-label="Select project screenshot">
            {images.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        <span aria-live="polite">
          {previewLabel}
          {hasControls && ` · ${active + 1} / ${images.length}`}
          <span className="sr-only"> {image.alt}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function ProjectArt({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const { id, preview } = project;
  if (preview.kind === "workflow") {
    return (
      <ol className="project-workflow" aria-label="Project workflow">
        {preview.steps.map((step, index) => (
          <li key={step}>
            <span aria-hidden="true" className="mono">
              0{index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    );
  }
  if (detail) return <Screenshots preview={preview} />;
  const { images, portrait } = preview;
  return (
    <div className={`project-art art-screenshot-${id}`}>
      <div className="screenshot-label mono" aria-hidden="true">
        <span>{preview.label}</span>
        <span>{preview.caption} ↗</span>
      </div>
      <div className="project-cover" data-portrait={portrait || undefined}>
        {images.slice(0, portrait ? 3 : 1).map((image) => (
          <div key={image.src} className="project-screenshot-window">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                portrait
                  ? "(max-width: 700px) 20vw, 145px"
                  : "(max-width: 700px) 80vw, (max-width: 1400px) 43vw, 650px"
              }
            />
          </div>
        ))}
      </div>
      <div className="art-note mono" aria-hidden="true">
        <span>{previewLabel}</span>
        {images.length > 1 && <span>{images.length} screens</span>}
      </div>
    </div>
  );
}
