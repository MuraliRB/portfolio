"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Briefcase, CalendarDays, MapPin, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    id: "exp-sr-engineer",
    title: "Senior Full Stack Engineer",
    company: "TechNova Inc.",
    location: "San Francisco, CA",
    period: "2022 — Present",
    type: "Full-time",
    description:
      "Lead engineer on the core product team. Architected and built a multi-tenant SaaS platform serving 50,000+ users, reducing page load times by 40% through SSR optimization and edge caching.",
    achievements: [
      "Reduced API response time by 60% via PostgreSQL query optimization and Redis caching",
      "Led migration from monolith to microservices — zero downtime across 3 production deployments",
      "Mentored a team of 4 junior developers and established coding standards",
      "Implemented CI/CD pipelines reducing deployment time from 45 min to 8 min",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Docker",
    ],
    current: true,
  },
  {
    id: "exp-fullstack-dev",
    title: "Full Stack Developer",
    company: "PixelForge Agency",
    location: "Austin, TX",
    period: "2020 — 2022",
    type: "Full-time",
    description:
      "Developed and maintained 15+ client projects ranging from e-commerce platforms to custom CMS solutions, consistently delivering on time and under budget.",
    achievements: [
      "Built a custom headless CMS serving 3M+ monthly page views",
      "Integrated Stripe payment flows handling $2M+ in annual transactions",
      "Improved Core Web Vitals scores to 95+ on Google PageSpeed for all client sites",
      "Developed internal React component library used across all projects",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Stripe",
      "GraphQL",
      "Tailwind CSS",
    ],
    current: false,
  },
  {
    id: "exp-frontend-dev",
    title: "Frontend Developer",
    company: "StartupHub",
    location: "Remote",
    period: "2019 — 2020",
    type: "Contract",
    description:
      "Joined as the first frontend hire. Built the initial product UI from scratch, shipping the MVP in 6 weeks that secured $1.2M in seed funding.",
    achievements: [
      "Built UI from scratch that attracted 5,000+ beta users in first month",
      "Implemented real-time features using WebSockets",
      "Set up the entire frontend build toolchain and testing infrastructure",
    ],
    technologies: ["React", "JavaScript", "CSS Modules", "Firebase", "Cypress"],
    current: false,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-0 bottom-1/4 h-80 w-80 rounded-full opacity-10"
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
            <Briefcase className="mr-2 h-3.5 w-3.5" />
            Work History
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            5+ years of building products across startups, agencies, and
            enterprise teams.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden lg:block lg:left-1/2" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                id={exp.id}
                className={`relative flex flex-col gap-8 lg:flex-row ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Timeline dot (desktop) */}
                <div className="absolute left-1/2 top-8 -translate-x-1/2 hidden lg:flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background z-10">
                  {exp.current && (
                    <span className="h-2 w-2 rounded-full bg-primary animate-ping absolute" />
                  )}
                  <span
                    className={`h-2 w-2 rounded-full ${exp.current ? "bg-primary" : "bg-muted-foreground/50"}`}
                  />
                </div>

                {/* Date badge (desktop) */}
                <div
                  className={`hidden lg:flex lg:w-1/2 ${
                    index % 2 === 0
                      ? "lg:justify-end lg:pr-12"
                      : "lg:justify-start lg:pl-12"
                  } items-start pt-6`}
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    <span className="font-medium">{exp.period}</span>
                    {exp.current && (
                      <Badge className="ml-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className="lg:w-1/2 lg:pl-12 lg:pr-0">
                  {/* Mobile date */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 lg:hidden">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    <span>{exp.period}</span>
                    {exp.current && (
                      <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs">
                        Current
                      </Badge>
                    )}
                  </div>

                  <Card className="glass-card border-0 group transition-all hover:border-primary/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/10">
                    <CardContent className="p-6">
                      {/* Job header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-primary font-semibold text-sm">
                              {exp.company}
                            </span>
                            <span className="text-muted-foreground/50">·</span>
                            <Badge
                              variant="outline"
                              className="text-xs border-white/10 text-muted-foreground"
                            >
                              {exp.type}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary transition-colors mt-1 hidden sm:block" />
                      </div>

                      <p className="text-sm text-muted-foreground leading-6 mb-4">
                        {exp.description}
                      </p>

                      <Separator className="bg-white/8 mb-4" />

                      {/* Achievements */}
                      <ul className="space-y-2 mb-4">
                        {exp.achievements.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/8">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
