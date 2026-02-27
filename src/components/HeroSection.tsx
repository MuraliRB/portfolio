"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Twitter, Download, ArrowDown } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Shipped" },
  { value: "15+", label: "Happy Clients" },
  { value: "99%", label: "Client Satisfaction" },
];

export default function HeroSection() {
  const titleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const roles = [
      "Full Stack Developer",
      "React Specialist",
      "Node.js Engineer",
      "Cloud Architect",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentRole = roles[roleIndex];
      const el = titleRef.current;
      if (!el) return;

      if (!isDeleting) {
        el.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, isDeleting ? 60 : 100);
    };
    type();
  }, []);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
    >
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.79 0.18 196) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "glow-pulse 4s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, oklch(0.7 0.18 280) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "glow-pulse 5s ease-in-out infinite 1s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.79 0.18 196) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-32">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16 lg:items-center">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <Badge
              id="hero-badge"
              className="mb-6 inline-flex items-center gap-2 border-primary/30 bg-primary/10 text-primary px-4 py-1.5 text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for hire
            </Badge>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-foreground">Hello, I&apos;m</span>
              <br />
              <span className="gradient-text">Alex Carter</span>
            </h1>

            <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
              <span className="text-xl font-medium text-muted-foreground sm:text-2xl">
                I&apos;m a{" "}
              </span>
              <span
                ref={titleRef}
                id="hero-typing-title"
                className="text-xl font-semibold text-primary sm:text-2xl after:ml-0.5 after:inline-block after:h-6 after:w-0.5 after:animate-pulse after:bg-primary after:content-['']"
              />
            </div>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg mx-auto lg:mx-0">
              I craft exceptional digital experiences with modern tech stacks.
              Passionate about building scalable, performant, and beautiful
              applications from frontend to cloud.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button
                id="hero-view-projects"
                size="lg"
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40"
                onClick={() => scrollToSection("#projects")}
              >
                View My Work
              </Button>
              <Button
                id="hero-download-resume"
                size="lg"
                variant="outline"
                className="gap-2 border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 backdrop-blur-sm"
              >
                <Download className="h-4 w-4" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
              {[
                { icon: Github, label: "GitHub", href: "#", id: "hero-github" },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  href: "#",
                  id: "hero-linkedin",
                },
                {
                  icon: Twitter,
                  label: "Twitter",
                  href: "#",
                  id: "hero-twitter",
                },
              ].map(({ icon: Icon, label, href, id }) => (
                <a
                  key={label}
                  id={id}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right — Avatar */}
          <div className="relative flex-shrink-0 float-animation">
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 to-violet-500/20 blur-2xl" />
              <div className="absolute inset-2 rounded-full border-2 border-primary/30" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/10 bg-card">
                <Image
                  src="/avatar.png"
                  alt="Alex Carter — Full Stack Developer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Tech badges floating */}
              <div className="absolute -right-4 top-8 rounded-xl border border-white/10 bg-card/90 backdrop-blur-sm px-3 py-2 text-xs font-semibold text-primary shadow-xl">
                &lt;React /&gt;
              </div>
              <div className="absolute -left-4 bottom-16 rounded-xl border border-white/10 bg-card/90 backdrop-blur-sm px-3 py-2 text-xs font-semibold text-violet-400 shadow-xl">
                Node.js
              </div>
              <div className="absolute -bottom-2 right-8 rounded-xl border border-white/10 bg-card/90 backdrop-blur-sm px-3 py-2 text-xs font-semibold text-emerald-400 shadow-xl">
                TypeScript
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              id={`hero-stat-${i}`}
              className="glass-card rounded-2xl p-6 text-center transition-all hover:border-primary/20 hover:bg-white/6"
            >
              <div className="text-3xl font-extrabold gradient-text">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center">
          <button
            id="hero-scroll-down"
            onClick={() => scrollToSection("#about")}
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="text-xs font-medium tracking-widest uppercase">
              Scroll Down
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
