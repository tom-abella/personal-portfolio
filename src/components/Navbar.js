"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/content";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      let current = "";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            className="font-serif text-[1.3rem] leading-none tracking-[-0.01em] text-ink transition-colors hover:text-accent"
          >
            T. L. Abella
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`relative font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                    active ? "text-accent" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 right-0 h-px bg-accent transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}

            <ThemeToggle />

            <a
              href="/resume.pdf"
              download="Tom Leonard Abella - Resume.pdf"
              className="btn"
            >
              Résumé
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="eyebrow text-ink md:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule bg-paper md:hidden">
          <div className="wrap flex flex-col py-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`border-b border-rule py-3 text-left font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                  activeSection === link.id ? "text-accent" : "text-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-4 flex items-center justify-between border-b border-rule pb-4">
              <span className="eyebrow">Theme</span>
              <ThemeToggle />
            </div>
            <a
              href="/resume.pdf"
              download="Tom Leonard Abella - Resume.pdf"
              className="btn mt-4 mb-2 w-full"
            >
              Download résumé
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
