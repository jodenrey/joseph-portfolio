"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Wordmark } from "./ui/wordmark";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [active, setActive] = useState("#top");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = siteConfig.nav.map(({ href }) =>
      document.querySelector(href),
    );
    const progress = CSS.supports("animation-timeline: scroll(root block)")
      ? null
      : progressRef.current;
    let last = "";
    const update = () => {
      const scrollRange =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      const atBottom = Math.ceil(scrollTop) >= scrollRange;
      if (progress) {
        const fraction = scrollRange > 0 ? scrollTop / scrollRange : 0;
        progress.style.setProperty(
          "--scroll-progress",
          String(Math.max(0, Math.min(fraction, 1))),
        );
      }
      const current = sections
        .filter(
          (section) =>
            section &&
            section.getBoundingClientRect().top <= window.innerHeight * 0.36,
        )
        .pop();
      const next = atBottom ? "#contact" : "#" + (current?.id ?? "top");
      if (last === next) return;
      last = next;
      setActive(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const resize = progress ? new ResizeObserver(update) : null;
    resize?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      resize?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const media = window.matchMedia("(min-width: 980px)");
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    media.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      media.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className="site-header" ref={menuRef}>
      <span className="scroll-progress" aria-hidden="true" ref={progressRef} />
      <div className="wrap nav-inner">
        <Wordmark onClick={() => setOpen(false)} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteConfig.nav.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a
            className="nav-resume"
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeDownloadFileName}
          >
            <span>Resume</span>
            <ArrowDownToLine size={16} />
          </a>
          <button
            className="icon-button menu-toggle"
            ref={toggleRef}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav wrap"
          aria-label="Mobile navigation"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
