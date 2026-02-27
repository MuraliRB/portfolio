"use client";

import { Code2, Heart, Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/8 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 border border-primary/30">
              <Code2 className="h-4 w-4 text-primary" />
            </div>
            <span className="gradient-text text-lg font-bold">Alex Carter</span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`footer-${link.label.toLowerCase()}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector(link.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: "#", id: "footer-github", label: "GitHub" },
              {
                icon: Linkedin,
                href: "#",
                id: "footer-linkedin",
                label: "LinkedIn",
              },
              {
                icon: Twitter,
                href: "#",
                id: "footer-twitter",
                label: "Twitter",
              },
            ].map(({ icon: Icon, href, id, label }) => (
              <a
                key={id}
                id={id}
                href={href}
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-all"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Alex Carter. Made with{" "}
            <Heart className="inline h-3.5 w-3.5 text-rose-500 mx-0.5" /> and{" "}
            <span className="text-primary font-medium">Next.js</span>
          </p>

          <button
            id="footer-scroll-top"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <span>Back to top</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
