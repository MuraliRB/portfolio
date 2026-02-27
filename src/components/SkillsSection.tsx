"use client";

import { useRef, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cpu, Globe, Cloud, Wrench } from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Globe,
    skills: [
      { name: "React / Next.js", level: 95, color: "oklch(0.79 0.18 196)" },
      { name: "TypeScript", level: 90, color: "oklch(0.7 0.18 260)" },
      { name: "Tailwind CSS", level: 92, color: "oklch(0.75 0.2 220)" },
      { name: "Redux / Zustand", level: 85, color: "oklch(0.7 0.18 280)" },
      { name: "GraphQL", level: 78, color: "oklch(0.68 0.2 320)" },
      { name: "Framer Motion", level: 80, color: "oklch(0.72 0.19 196)" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Cpu,
    skills: [
      { name: "Node.js / Express", level: 92, color: "oklch(0.75 0.18 150)" },
      { name: "PostgreSQL", level: 88, color: "oklch(0.79 0.18 196)" },
      { name: "Prisma ORM", level: 85, color: "oklch(0.72 0.19 196)" },
      { name: "Redis", level: 80, color: "oklch(0.68 0.2 30)" },
      { name: "REST APIs", level: 95, color: "oklch(0.7 0.18 196)" },
      { name: "Python / FastAPI", level: 75, color: "oklch(0.78 0.19 140)" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      {
        name: "AWS (EC2, S3, Lambda)",
        level: 85,
        color: "oklch(0.74 0.19 50)",
      },
      { name: "Docker", level: 88, color: "oklch(0.79 0.18 196)" },
      {
        name: "CI/CD (GitHub Actions)",
        level: 82,
        color: "oklch(0.7 0.18 260)",
      },
      { name: "Kubernetes", level: 70, color: "oklch(0.68 0.2 196)" },
      { name: "Terraform", level: 65, color: "oklch(0.7 0.18 280)" },
      { name: "Vercel / Netlify", level: 90, color: "oklch(0.97 0 0)" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git / GitHub", level: 95, color: "oklch(0.74 0.19 50)" },
      { name: "VS Code", level: 95, color: "oklch(0.79 0.18 196)" },
      { name: "Figma", level: 78, color: "oklch(0.7 0.18 320)" },
      {
        name: "Jest / Testing Library",
        level: 82,
        color: "oklch(0.68 0.2 30)",
      },
      { name: "Postman", level: 90, color: "oklch(0.72 0.19 40)" },
      { name: "Linear / Jira", level: 85, color: "oklch(0.7 0.18 270)" },
    ],
  },
];

function SkillBar({
  name,
  level,
  color,
  index,
}: {
  name: string;
  level: number;
  color: string;
  index: number;
}) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimated(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-semibold" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/8 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
}

const techBadges = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "GraphQL",
  "Tailwind",
  "Prisma",
  "Kubernetes",
  "Python",
  "FastAPI",
  "Terraform",
  "Git",
  "Figma",
  "Jest",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-0 top-1/4 h-96 w-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.7 0.18 280), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 border-primary/30 bg-primary/10 text-primary px-4 py-1.5">
            <Cpu className="mr-2 h-3.5 w-3.5" />
            Tech Stack
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built over 5+ years of building real-world
            applications.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="frontend" className="space-y-8">
          <TabsList
            id="skills-tabs"
            className="grid w-full grid-cols-2 gap-2 bg-transparent sm:grid-cols-4 sm:gap-0 sm:bg-white/5 sm:p-1 sm:rounded-xl h-auto"
          >
            {skillCategories.map(({ id, label, icon: Icon }) => (
              <TabsTrigger
                key={id}
                value={id}
                id={`skills-tab-${id}`}
                className="flex items-center gap-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-white/8 sm:border-0 py-2.5"
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {skillCategories.map(({ id, skills }) => (
            <TabsContent key={id} value={id} className="mt-0">
              <div className="grid gap-5 sm:grid-cols-2">
                {skills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} index={i} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Tech badge cloud */}
        <div className="mt-16 text-center">
          <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-widest">
            Also familiar with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {techBadges.map((tech) => (
              <Badge
                key={tech}
                id={`tech-badge-${tech.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                variant="outline"
                className="border-white/12 bg-white/4 text-muted-foreground hover:border-primary/30 hover:text-primary hover:bg-primary/10 transition-all cursor-default px-3 py-1.5"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
