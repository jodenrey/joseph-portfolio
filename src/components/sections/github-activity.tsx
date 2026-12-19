import { ArrowUpRight, Github } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getGitHubCalendar } from "@/lib/github-calendar";
import { ContributionGraph } from "./contribution-graph";
import styles from "./github-activity.module.css";

export async function GitHubActivity() {
  const author = siteConfig.handles.github;
  const days = await getGitHubCalendar(author);
  const query = new URLSearchParams({
    q: `author:${author} is:public`,
    type: "commits",
    s: "author-date",
    o: "desc",
  });

  return (
    <section
      id="github"
      className={styles.panel}
      aria-labelledby="github-title"
    >
      <div className={styles.header}>
        <h3 id="github-title">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} aria-hidden="true" /> GitHub contributions
            <span className="sr-only">by @{author} (opens in a new tab)</span>
          </a>
        </h3>
        <a
          className="text-link"
          href={`https://github.com/search?${query}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View commits <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      {days.length > 0 ? (
        <ContributionGraph days={days} />
      ) : (
        <a className="text-link" href={siteConfig.socials.github}>
          View @{author} on GitHub <ArrowUpRight size={16} />
        </a>
      )}
    </section>
  );
}
