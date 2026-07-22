import Image from "next/image";
import { Mail } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { LinkedInIcon } from "@/components/portfolio/linkedin-icon";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="bg-linear-to-b from-secondary/60 to-background px-6 py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
        <div className="relative shrink-0">
          <div className="relative size-72 overflow-hidden rounded-full border-2 border-yellow-400 bg-muted shadow-2xl">
            <Image
              src="/hr-portfolio/shweta-sharma.jpg"
              alt="Shweta Sharma"
              fill
              sizes="256px"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -right-4 -bottom-4 rounded-lg bg-primary px-8 py-3 text-center text-primary-foreground shadow-lg">
            <p className="text-lg leading-tight font-semibold">2+ Years</p>
            <p className="text-sm leading-tight">Experience</p>
          </div>
        </div>

        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-7xl font-medium text-primary sm:text-6xl">
            Shweta Sharma
          </h1>
          <p className="mt-3 text-2xl font-medium text-foreground/80">
            HR Executive | Payroll &amp; Compliance | End-to-End Talent
            Acquisition Executive
          </p>
          <p className="mt-6 text-gray-700 text-xl">
            Dynamic and process-driven HR professional with a strong
            foundation in corporate BPO operations, specialized retail
            recruitment training, and IT industry HR operations. Backed by a
            post-graduation in Human Resources, I specialize in combining
            structural data accuracy (Payroll, GST data, Background
            Verification) with impactful employee life-cycle management
            (Onboarding, Training Coordination, and Relations).
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="mailto:ss5285520@gmail.com"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-14 gap-2 rounded-lg px-8 text-lg font-semibold",
              )}
            >
              <Mail className="size-5" data-icon="inline-start" />
              Get in Touch
            </a>
            <a
              href="https://www.linkedin.com/in/shweta-sharma-76622b274/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-14 gap-2 rounded-lg border-2 px-8 text-lg font-semibold text-primary border-primary",
              )}
            >
              <LinkedInIcon className="size-5 text-primary" data-icon="inline-start" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
