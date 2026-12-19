import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Wordmark } from "./ui/wordmark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Wordmark />
        <p>
          © {new Date().getFullYear()} {siteConfig.fullName}
        </p>
        <a href="#top" className="text-link">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
