"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Coffee, Rocket, Heart, MapPin, Calendar } from "lucide-react";

const highlights = [
  {
    icon: Coffee,
    label: "Coffee-fueled coder",
    desc: "Turning caffeine into scalable code since 2019.",
  },
  {
    icon: Rocket,
    label: "Ship fast. Iterate faster.",
    desc: "I believe in building MVPs quickly and refining based on real feedback.",
  },
  {
    icon: Heart,
    label: "Open source advocate",
    desc: "Contributing to the community and learning from brilliant engineers worldwide.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 border-primary/30 bg-primary/10 text-primary px-4 py-1.5">
            <User className="mr-2 h-3.5 w-3.5" />
            About Me
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Crafting digital <span className="gradient-text">experiences</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A full-stack developer who bridges the gap between design and
            engineering.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: Story */}
          <div className="space-y-6">
            <div className="space-y-4 text-muted-foreground leading-7">
              <p>
                I&apos;m{" "}
                <span className="font-semibold text-foreground">
                  Alex Carter
                </span>
                , a full-stack developer with over{" "}
                <span className="text-primary font-semibold">
                  5 years of experience
                </span>{" "}
                building web applications that are fast, accessible, and
                delightful to use.
              </p>
              <p>
                My journey started with a curiosity about how websites work,
                which quickly evolved into a deep passion for building them. I
                specialize in{" "}
                <span className="text-primary font-semibold">
                  React, Next.js, and Node.js
                </span>{" "}
                on the frontend and backend, while leveraging cloud services
                like AWS and GCP to deploy resilient, scalable infrastructure.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me contributing to
                open source, writing technical blogs, or exploring the latest in
                AI and developer tooling.
              </p>
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { icon: MapPin, label: "Location", value: "San Francisco, CA" },
                { icon: Calendar, label: "Experience", value: "5+ Years" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/4 p-4"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                    <div className="text-sm font-semibold text-foreground">
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                id="about-contact-btn"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get in Touch
              </Button>
              <Button
                id="about-resume-btn"
                variant="outline"
                className="border-white/15 bg-white/5 hover:bg-white/10"
              >
                View Resume
              </Button>
            </div>
          </div>

          {/* Right: Highlight Cards */}
          <div className="space-y-4">
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <Card
                key={label}
                id={`about-highlight-${i}`}
                className="glass-card border-0 transition-all hover:border-primary/20 hover:bg-white/6 group cursor-default"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all group-hover:bg-primary/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {desc}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Fun stat */}
            <Card className="glass-card border-0 bg-gradient-to-br from-primary/10 to-violet-500/10 border-primary/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Lines of code written
                    </div>
                    <div className="text-3xl font-extrabold gradient-text mt-1">
                      1.2M+
                    </div>
                  </div>
                  <div className="text-5xl opacity-20">{"</>"}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
