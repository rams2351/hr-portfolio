import {
  ClipboardCheck,
  FileSpreadsheet,
  HeartHandshake,
  ShieldCheck,
  UserSearch,
  Wallet,
} from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";

const categories = [
  {
    icon: UserSearch,
    title: "Recruitment & Sourcing",
    skills: [
      "Full-Cycle Recruitment",
      "IT & Non-IT Sourcing",
      "Requirement Gathering",
      "Interview Coordination",
    ],
  },
  {
    icon: Wallet,
    title: "Payroll & Compliance",
    skills: [
      "Payroll Data Processing",
      "PF / ESI / TDS",
      "Professional Tax",
      "Attendance & Leave Tracking",
    ],
  },
  {
    icon: ShieldCheck,
    title: "KYC & Background Verification",
    skills: [
      "Employee KYC",
      "Background Verification (BGV)",
      "Documentation Audit",
      "Data Compliance",
    ],
  },
  {
    icon: FileSpreadsheet,
    title: "Financial & GST Tracking",
    skills: [
      "HR Expense Tracking",
      "GST Data Sheets",
      "Cross-Verification",
      "Finance Reporting Support",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Onboarding & Training",
    skills: [
      "Onboarding Documentation",
      "Training Coordination",
      "Upskilling Tracking",
      "Module Logging",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Employee Engagement",
    skills: [
      "Feedback Surveys",
      "Pulse Checks",
      "Culture & Fun Initiatives",
      "Festival Celebrations",
    ],
  },
];

export function SkillsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="HR Core Competencies"
          description="Comprehensive HR skill set developed through hands-on experience across multiple industries"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ icon: Icon, title, skills }) => (
            <div
              key={title}
              className="rounded-xl border-t-4 border-primary bg-secondary/30 p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <p className="font-heading text-lg font-bold text-primary">
                  {title}
                </p>
              </div>
              <ul className="mt-4 space-y-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-foreground/80"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary/60" />
                    {skill}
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
