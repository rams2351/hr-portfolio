export function SiteFooter() {
  return (
    <footer className="border-t px-6 py-8 text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Shweta Sharma. All rights reserved.
      </p>
      <p className="mt-1 text-xs text-muted-foreground/70">
        HR Executive | Payroll &amp; Compliance | End-to-End Talent
        Acquisition Executive
      </p>
    </footer>
  );
}
