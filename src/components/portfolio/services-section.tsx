import {
  CalendarHeart,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  UserSearch,
  Users,
  Wallet,
} from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";

const services = [
  {
    icon: ClipboardCheck,
    title: "End-to-End Onboarding, KYC, & Document Auditing",
    description:
      "Complete onboarding journeys paired with rigorous KYC and background verification, ensuring every new hire's documentation is accurate, audited, and compliant.",
    areas: [
      "Onboarding documentation & registration",
      "KYC & background verification (BGV)",
      "Legal document auditing & filing",
      "Data compliance & security",
    ],
  },
  {
    icon: UserSearch,
    title: "Recruitment Solutions & Sourcing (IT & Non-IT)",
    description:
      "Full-cycle recruitment across IT and non-IT roles, from requirement gathering and sourcing through interview coordination to final selection.",
    areas: [
      "Dual-track IT / Non-IT sourcing",
      "Requirement gathering with hiring managers",
      "Interview scheduling & coordination",
      "Candidate follow-up & selection support",
    ],
  },
  {
    icon: Wallet,
    title: "Payroll Data Processing & Structural Auditing",
    description:
      "Accurate, timely payroll processing with structural compliance across PF, ESI, TDS, and Professional Tax, backed by attendance and leave tracking.",
    areas: [
      "Monthly payroll data preparation",
      "PF, ESI, TDS & Professional Tax",
      "Attendance & leave tracking",
      "Payroll accuracy audits",
    ],
  },
  {
    icon: FileSpreadsheet,
    title: "Corporate Expense & GST Tracking Support",
    description:
      "Cross-verified internal expense and GST data sheets that support the finance team with clean, audit-ready records.",
    areas: [
      "HR expense tracking",
      "GST data sheet maintenance",
      "Cross-verification & reporting",
      "Finance team support",
    ],
  },
  {
    icon: Users,
    title: "Training Coordination & Employee Feedback Surveys",
    description:
      "Organized training timelines and structured feedback collection to keep employee development and satisfaction on track.",
    areas: [
      "Training timeline coordination",
      "Module logging & upskilling tracking",
      "Post-onboarding & post-training feedback",
      "Pulse check surveys",
    ],
  },
  {
    icon: CalendarHeart,
    title: "Employee Engagement Event Planning & Execution",
    description:
      "Planning and running engagement activities and celebrations that keep morale high and culture strong.",
    areas: [
      "Weekend fun activities",
      "Festival celebrations",
      "Employee engagement games",
      "Culture-building initiatives",
    ],
  },
];

export function ServicesSection() {
  return (
    <section className="bg-secondary/40 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Services Offered"
          description="Comprehensive HR solutions tailored to your organizational needs"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description, areas }) => (
            <div
              key={title}
              className="rounded-2xl bg-card p-8 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-7" strokeWidth={1.75} />
                </span>
                <p className="font-heading text-2xl font-bold text-primary">
                  {title}
                </p>
              </div>

              <p className="mt-4 text-muted-foreground">{description}</p>

              <div className="mt-6 rounded-xl bg-secondary/50 p-6">
                <p className="font-semibold text-primary">Key Areas:</p>
                <ul className="mt-3 space-y-2">
                  {areas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2 text-foreground/80"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
