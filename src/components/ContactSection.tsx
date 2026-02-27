"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  MessageSquare,
  Send,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "alex@example.com",
    href: "mailto:alex@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
  },
];

const socials = [
  { icon: Github, label: "GitHub", href: "#", username: "@alexcarter" },
  { icon: Linkedin, label: "LinkedIn", href: "#", username: "in/alexcarter" },
  { icon: Twitter, label: "Twitter", href: "#", username: "@alexcarterdev" },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 h-96 w-[800px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.79 0.18 196), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 border-primary/30 bg-primary/10 text-primary px-4 py-1.5">
            <MessageSquare className="mr-2 h-3.5 w-3.5" />
            Contact
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="gradient-text">Something Great</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s
            discuss how we can work together.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card border-0">
              <CardContent className="p-6 space-y-5">
                <h3 className="text-lg font-bold text-foreground">
                  Get In Touch
                </h3>
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    id={`contact-info-${label.toLowerCase()}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary group-hover:bg-primary/25 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        {label}
                      </div>
                      <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>

            {/* Socials */}
            <Card className="glass-card border-0">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Follow Me
                </h3>
                {socials.map(({ icon: Icon, label, href, username }) => (
                  <a
                    key={label}
                    href={href}
                    id={`contact-social-${label.toLowerCase()}`}
                    className="flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {label}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground/60 group-hover:text-primary transition-colors">
                      {username}
                    </span>
                  </a>
                ))}
              </CardContent>
            </Card>

            {/* Availability */}
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
              <div className="relative">
                <span className="absolute h-3 w-3 rounded-full bg-emerald-400 animate-ping" />
                <span className="relative h-3 w-3 rounded-full bg-emerald-400 block" />
              </div>
              <div>
                <div className="text-sm font-semibold text-emerald-400">
                  Available for Work
                </div>
                <div className="text-xs text-muted-foreground">
                  Open to full-time & freelance roles
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <Card className="glass-card border-0">
              <CardContent className="p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground max-w-sm">
                      Thanks for reaching out. I&apos;ll get back to you within
                      24 hours.
                    </p>
                    <Button
                      id="contact-send-another"
                      variant="outline"
                      className="mt-4 border-white/15 bg-white/5 hover:bg-white/10"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          email: "",
                          subject: "",
                          message: "",
                        });
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-lg font-bold text-foreground mb-6">
                      Send a Message
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-name"
                          className="text-sm font-medium text-muted-foreground"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          placeholder="John Doe"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="border-white/10 bg-white/5 focus:border-primary/50 focus:ring-primary/20 placeholder:text-muted-foreground/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-medium text-muted-foreground"
                        >
                          Email Address
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className="border-white/10 bg-white/5 focus:border-primary/50 focus:ring-primary/20 placeholder:text-muted-foreground/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-subject"
                        className="text-sm font-medium text-muted-foreground"
                      >
                        Subject
                      </Label>
                      <Input
                        id="contact-subject"
                        name="subject"
                        placeholder="Project discussion, freelance work, etc."
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="border-white/10 bg-white/5 focus:border-primary/50 focus:ring-primary/20 placeholder:text-muted-foreground/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-message"
                        className="text-sm font-medium text-muted-foreground"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        placeholder="Tell me about your project, timeline, and budget..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="border-white/10 bg-white/5 focus:border-primary/50 focus:ring-primary/20 placeholder:text-muted-foreground/50 resize-none"
                      />
                    </div>

                    <Button
                      id="contact-submit"
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all"
                    >
                      {loading ? (
                        <>
                          <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
