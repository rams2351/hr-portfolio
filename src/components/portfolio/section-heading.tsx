import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("text-center", className)}>
      <h2 className="text-4xl font-bold text-primary sm:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-24 bg-primary" />
      {description && (
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
