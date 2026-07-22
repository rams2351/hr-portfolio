"use client";

import type { FormEvent } from "react";
import { Mail, Phone, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LinkedInIcon } from "@/components/portfolio/linkedin-icon";
import { SectionHeading } from "@/components/portfolio/section-heading";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ss5285520@gmail.com",
    href: "mailto:ss5285520@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8278796267",
    href: "tel:+918278796267",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/shweta-sharma-76622b274/",
  },
];

const availableFor = [
  "Full-time HR Executive Positions",
  "HR Consulting Projects",
  "Recruitment Services (IT & Non-IT)",
  "Payroll & Compliance Consultation",
];

const CONTACT_EMAIL = "ss5285520@gmail.com";

function handleSendMessage(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const name = data.get("name")?.toString().trim() ?? "";
  const email = data.get("email")?.toString().trim() ?? "";
  const subject = data.get("subject")?.toString().trim() || "Portfolio Contact Form";
  const message = data.get("message")?.toString().trim() ?? "";

  const body = [`Name: ${name}`, `Email: ${email}`, "", message]
    .join("\n")
    .trim();

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-secondary/40 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Get In Touch"
          description="I'm always open to discussing HR opportunities, consulting projects, or career advice. Feel free to reach out!"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="font-heading text-2xl font-bold text-primary">
              Contact Information
            </p>
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="flex items-center gap-4 rounded-2xl bg-card p-5 shadow-sm"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-medium text-primary">{label}</p>
                  <p className="text-foreground/80">{value}</p>
                </div>
              </a>
            ))}

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <p className="font-heading text-lg font-bold text-primary">
                Available For
              </p>
              <ul className="mt-3 space-y-2">
                {availableFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-foreground/80"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-card p-8 shadow-sm">
            <p className="font-heading text-2xl font-bold text-primary">
              Send a Message
            </p>
            <form className="mt-6 space-y-5" onSubmit={handleSendMessage}>
              <div className="space-y-1.5">
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" name="name" required placeholder="John Doe" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Your Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="HR Opportunity / Consultation"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={10}
                  className="h-28"
                  required
                  placeholder="Tell me about your requirements..."
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                <Send className="size-4" data-icon="inline-start" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
