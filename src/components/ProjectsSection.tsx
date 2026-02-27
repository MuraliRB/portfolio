"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FolderOpen, ExternalLink, Github, Star, Eye } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  longDesc: string;
  tags: string[];
  category: string;
  stars: number;
  views: string;
  liveUrl: string;
  githubUrl: string;
  gradient: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    id: "project-saas-platform",
    title: "SaaS Analytics Platform",
    description:
      "A real-time analytics dashboard for SaaS companies with multi-tenant support.",
    longDesc:
      "Built with Next.js, PostgreSQL, and Recharts. Features real-time data streaming via WebSockets, role-based access control, and automated reporting.",
    tags: ["Next.js", "PostgreSQL", "Redis", "WebSockets", "Recharts"],
    category: "Full Stack",
    stars: 248,
    views: "12.4k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-cyan-500/20 to-blue-600/10",
    featured: true,
  },
  {
    id: "project-ecommerce",
    title: "E-Commerce Engine",
    description:
      "Full-featured e-commerce platform with Stripe payments and AI recommendations.",
    longDesc:
      "Includes inventory management, order tracking, Stripe integration, and an ML-powered product recommendation engine built with Python FastAPI.",
    tags: ["React", "Node.js", "Stripe", "MongoDB", "FastAPI"],
    category: "Full Stack",
    stars: 189,
    views: "8.7k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-violet-500/20 to-purple-600/10",
    featured: true,
  },
  {
    id: "project-devops-dashboard",
    title: "DevOps Dashboard",
    description:
      "Kubernetes cluster monitoring dashboard with alerting and auto-scaling controls.",
    longDesc:
      "Real-time pod metrics, log aggregation, deployment controls, and Slack alerting. Deployed on AWS EKS with Terraform infrastructure.",
    tags: ["React", "Kubernetes", "AWS", "Terraform", "Grafana"],
    category: "DevOps",
    stars: 312,
    views: "15.1k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-emerald-500/20 to-teal-600/10",
    featured: true,
  },
  {
    id: "project-ai-writer",
    title: "AI Content Writer",
    description:
      "GPT-4 powered content generation tool with SEO optimization and export features.",
    longDesc:
      "Integrates OpenAI API for intelligent content generation. Features include tone selection, SEO keyword suggestions, and Markdown/PDF export.",
    tags: ["Next.js", "OpenAI", "TypeScript", "Prisma", "Tailwind"],
    category: "AI / ML",
    stars: 156,
    views: "9.2k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-orange-500/20 to-amber-600/10",
  },
  {
    id: "project-collab-app",
    title: "Real-Time Collab App",
    description:
      "Notion-like collaborative editor with live cursors and operational transforms.",
    longDesc:
      "Built on top of Yjs and Tiptap editor. Supports live cursors, comments, rich text blocks, and offline editing with conflict resolution.",
    tags: ["React", "Yjs", "Tiptap", "Node.js", "WebRTC"],
    category: "Full Stack",
    stars: 94,
    views: "5.3k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-pink-500/20 to-rose-600/10",
  },
  {
    id: "project-cli-tool",
    title: "Developer CLI Toolkit",
    description:
      "A powerful CLI for scaffolding projects, managing env vars, and deploying to cloud.",
    longDesc:
      "Built with Node.js and Commander.js. Supports project templates, environment management, and one-command deployments to AWS, GCP, and Vercel.",
    tags: ["Node.js", "TypeScript", "CLI", "AWS SDK", "Commander.js"],
    category: "DevOps",
    stars: 421,
    views: "22.8k",
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-lime-500/20 to-green-600/10",
  },
];

const categories = ["All", "Full Stack", "DevOps", "AI / ML"];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-0 top-1/3 h-80 w-80 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.79 0.18 196), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 border-primary/30 bg-primary/10 text-primary px-4 py-1.5">
            <FolderOpen className="mr-2 h-3.5 w-3.5" />
            My Work
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my range across frontend,
            backend, and cloud engineering.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`projects-filter-${cat.toLowerCase().replace(/\s/g, "-").replace("/", "")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "border border-white/10 bg-white/5 text-muted-foreground hover:border-primary/30 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card
              key={project.id}
              id={project.id}
              className={`glass-card border-0 overflow-hidden group transition-all hover:border-primary/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 ${
                project.featured ? "ring-1 ring-white/10" : ""
              }`}
            >
              {/* Top gradient bar */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${project.gradient.replace("/20", "").replace("/10", "")}`}
              />

              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`h-10 w-10 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                  >
                    <FolderOpen className="h-5 w-5 text-primary" />
                  </div>
                  {project.featured && (
                    <Badge className="border-primary/30 bg-primary/10 text-primary text-xs">
                      Featured
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-bold text-foreground mt-4 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-6">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400" />
                    {project.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {project.views}
                  </span>
                  <span className="ml-auto text-xs text-primary font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-md border border-white/10 bg-white/5 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-xs px-2 py-0.5 rounded-md border border-white/10 bg-white/5 text-muted-foreground">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/8">
                  <Button
                    id={`${project.id}-live`}
                    size="sm"
                    className="flex-1 gap-1.5 bg-primary/15 text-primary hover:bg-primary/25 border border-primary/20"
                    asChild
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    id={`${project.id}-github`}
                    size="sm"
                    variant="outline"
                    className="border-white/12 bg-white/5 hover:bg-white/10"
                    asChild
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Button
            id="projects-view-all"
            variant="outline"
            size="lg"
            className="gap-2 border-white/15 bg-white/5 hover:bg-white/10"
            asChild
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              View All on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
