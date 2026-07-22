import { ShieldCheck, TrendingUp, Users } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";

const highlights = [
  {
    icon: TrendingUp,
    title: "Analytical & Data-Driven",
    description:
      "Proven ability to handle payroll data calculations, cross-verify attendance/leaves, and maintain accurate internal HR expense and GST data sheets.",
  },
  {
    icon: ShieldCheck,
    title: "Risk & Compliance Management",
    description:
      "Skilled in executing detailed Know Your Customer (KYC) protocols and rigorous background verification (BGV) checks for incoming hires.",
  },
  {
    icon: Users,
    title: "Employee Life-Cycle Optimization",
    description:
      "Hands-on experience managing everything from smooth onboarding documentation and training coordination to collecting employee feedback.",
  },
];

export function AboutSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="About Me" className="mb-12" />

        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h3 className="text-3xl font-semibold text-primary">
              Career Journey
            </h3>
            <div className="mt-4 space-y-4 text-gray-700 text-xl">
              <p>
                My professional journey began in July 2024 as a Customer Care
                Support Representative in Operations at Concentrix (CNX)
                within the Business Process Outsourcing industry. This role
                sharpened my corporate communication, high-empathy problem
                solving, and escalation handling right out of college.
                Following the completion of my Post Graduation in Human
                Resources, I transitioned into my core field through a
                rigorous 6-month HR internship with the retail brand EMERGE,
                managing full-cycle IT and Non-IT recruitment.
              </p>
              <p>
                Today, as an HR Executive at Shine Web Services, I bridge the
                gap between compliance data and people management. Under
                senior guidance, I manage end-to-end recruitment pipelines,
                run risk-mitigation processes like employee KYC and
                background verification, track internal expenses/GST data,
                and structure monthly payroll processing. I am deeply
                committed to crafting seamless onboarding experiences,
                coordinating employee training, and leveraging structured
                feedback to optimize the workplace culture.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between mt-10">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 rounded-lg border-l-4 border-primary bg-secondary/50 p-6 shadow-xl"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-heading font-medium text-primary">
                    {title}
                  </p>
                  <p className="mt-1 text-gray-700 text-base">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
