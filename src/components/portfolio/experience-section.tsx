import { Briefcase, Calendar } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";

const roles = [
  {
    title: "HR Executive",
    company: "Shine Web Services",
    industry: "IT Services and IT Consulting",
    dates: "Feb 16, 2026 - Present",
    bullets: [
      {
        label: "Onboarding & Documentation",
        text: "Own the end-to-end welcome and registration journey for new hires; collect, audit, and systematically file all vital employee legal documentation.",
      },
      {
        label: "KYC & Background Verification",
        text: "Conduct rigorous KYC checks and background verification protocols for new joiners to maintain organizational security and data compliance.",
      },
      {
        label: "Payroll & Data Administration",
        text: "Prepare and streamline monthly payroll data under senior guidance; manage employee attendance, leave trackers, and structural compliance elements (PF, ESI, TDS, Professional Tax).",
      },
      {
        label: "Financial Tracking",
        text: "Oversee and cross-verify internal HR expenses and basic GST data sheets to support the finance department.",
      },
      {
        label: "Training Coordination",
        text: "Organize internal training timelines, coordinate with training leads, log employee modules, and track upskilling progress.",
      },
      {
        label: "Employee Feedback & Surveys",
        text: "Collect and evaluate employee feedback post-onboarding, post-training, and during routine pulse checks to flag areas of improvement for management.",
      },
      {
        label: "Culture & Fun Initiatives",
        text: "Plan and execute weekend fun activities, festival celebrations, and employee engagement games to keep office morale high.",
      },
      {
        label: "Inter-Department Coordination",
        text: "Coordinate fluidly with the Executive Management and Accounts teams to complete tasks with zero structural delays.",
      },
    ],
  },
  {
    title: "HR Intern",
    company: "EMERGE",
    industry: "Retail Industry",
    dates: "6 Months",
    bullets: [
      {
        label: "Dual-Track Hiring",
        text: "Managed complete sourcing and initial screening for both IT profiles and Non-IT retail/corporate roles.",
      },
      {
        label: "Requirement Gathering",
        text: "Collaborated closely with internal department heads to understand real-time hiring needs and build precise job descriptions.",
      },
      {
        label: "Interview Lifecycle",
        text: "Sourced candidates, scheduled interviews directly with hiring managers, managed follow-ups, and assisted the core team during final selection rounds.",
      },
    ],
  },
  {
    title: "Customer Care Support Representative – Operations",
    company: "Concentrix (CNX)",
    industry: "Business Process Outsourcing (BPO)",
    dates: "Jul 9, 2024 - Jan 28, 2025",
    bullets: [
      {
        label: "Ticket Auditing & Approval",
        text: "Evaluated and approved specific operational and customer-related support tickets for Uber Rides and Uber Eats platforms based on predefined compliance guidelines.",
      },
      {
        label: "Fraud Risk & Policy Mitigation",
        text: "Monitored task queues to identify, flag, and resolve ticket anomalies or suspicious activities related to fraud and policy violations.",
      },
      {
        label: "Verification & Documentation",
        text: "Maintained high accuracy in verifying data points before ticket approvals, establishing a strong attention-to-detail skill set that now supports my HR auditing capabilities.",
      },
    ],
  },
];

export function ExperienceSection() {
  return (
    <section className="bg-secondary/40 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Work Experience" />

        <div className="mt-12 space-y-8">
          {roles.map((role, i) => (
            <div
              key={i}
              className="rounded-2xl border-l-4 border-primary bg-card p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Briefcase className="size-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-heading text-2xl font-bold text-primary">
                      {role.title}
                    </p>
                    <p className="mt-1 text-foreground/80">{role.company}</p>
                    <p className="text-sm text-muted-foreground">
                      {role.industry}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-foreground">
                  <Calendar className="size-4" />
                  {role.dates}
                </span>
              </div>

              <p className="mt-6 font-semibold text-primary">
                Key Responsibilities:
              </p>
              <ul className="mt-3 space-y-3">
                {role.bullets.map((bullet, j) => (
                  <li key={j} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                    <span>
                      <span className="font-medium text-foreground">
                        {bullet.label}:
                      </span>{" "}
                      {bullet.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
