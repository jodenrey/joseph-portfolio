import { siteConfig } from "@/config/site";

export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      onClick={onClick}
      className="wordmark"
      href="#top"
      aria-label={siteConfig.fullName + ", home"}
    >
      <svg
        viewBox="0 0 65 38"
        width="58"
        height="34"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10 3h20l-8 24c-1.5 4.8-5 7-10 7H0l2.5-7.5H12c1.3 0 2-.5 2.5-2L19 10.5H7.5Z" />
        <path d="M34.7 3h8L32.5 34h-8Z" fill="var(--accent)" />
        <path d="M47.5 3H55c14 0 10 17.5-1 20.2L60 34h-9.2l-6-11.5L41 34h-7L40 16h11.5c4.7 0 6-5.5 2.2-5.5H45Z" />
      </svg>
    </a>
  );
}
