import { Building2, Rocket } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";

const achievements = [
  {
    icon: Building2,
    title: "Multi-Industry Experience",
    badge: "3 Industries",
    description:
      "Built HR experience across three distinct industries — BPO, Retail, and IT — gaining a versatile, adaptable approach to people management.",
  },
  {
    icon: Rocket,
    title: "Fast Transition into HR Leadership",
    badge: "~2 Years",
    description:
      "Moved from a non-HR support role into an HR Executive position in under two years, taking on recruitment, payroll, and compliance ownership along the way.",
  },
];

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3", label: "Industries" },
  { value: "3", label: "Roles Held" },
];

export function AchievementsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Key Achievements"
          description="Milestones that reflect versatility, growth, and impact in HR"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map(({ icon: Icon, title, badge, description }) => (
            <div
              key={title}
              className="rounded-2xl bg-card p-8 shadow-sm ring-1 ring-foreground/10"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-heading text-lg font-bold text-primary">
                    {title}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    {badge}
                  </span>
                </div>
              </div>
              <p className="mt-4 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-secondary/50 p-6 text-center"
            >
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
