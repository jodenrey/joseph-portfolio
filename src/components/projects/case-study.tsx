"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, Github, LockKeyhole, X } from "lucide-react";
import type { Project } from "@/config/site";
import { ProjectArt } from "./project-art";

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.signInRequired ? "Sign in to" : "Live site for"} ${project.title}`}
        >
          {project.signInRequired ? "Sign in" : "Live site"}{" "}
          <ArrowUpRight size={15} />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            project.privateRepo
              ? `GitHub (private) — ${project.title} source, access required`
              : `${project.title} source on GitHub`
          }
        >
          {project.privateRepo ? (
            <LockKeyhole size={14} />
          ) : (
            <Github size={15} />
          )}
          {project.privateRepo ? "GitHub (private)" : "GitHub"}
        </a>
      )}
    </div>
  );
}

export function StackTags({ project }: { project: Project }) {
  return (
    <ul className="tags">
      {project.stack.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CaseStudy({
  project,
  label = "Case study",
}: {
  project: Project;
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();
  const study = project.study;
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className="text-link study-trigger"
        aria-label={
          label === "Case study"
            ? `Case study — ${project.title}`
            : `${project.title} case study`
        }
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        {label} <ArrowUpRight size={17} />
      </button>
      <dialog
        ref={dialog}
        className="study"
        aria-labelledby={id}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onClose={() => setOpen(false)}
      >
        <div>
          <header className="study-header">
            <h2 id={id}>{project.title}</h2>
            <button
              className="icon-button"
              aria-label="Close case study"
              onClick={() => dialog.current?.close()}
            >
              <X size={22} />
            </button>
          </header>
          {open && (
            <div className="study-body">
              <ProjectArt project={project} detail />
              <h3>The challenge</h3>
              <p>{study.challenge}</p>
              <h3>My approach</h3>
              <p>{study.approach}</p>
              <h3>Architecture</h3>
              <p>{study.architecture}</p>
              <StackTags project={project} />
              {project.bullets && (
                <details>
                  <summary>Implementation details</summary>
                  <ul>
                    {project.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              )}
              <h3>Outcome</h3>
              <p>{study.outcome}</p>
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
