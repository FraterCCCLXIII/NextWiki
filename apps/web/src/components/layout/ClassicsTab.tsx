import Link from "next/link";
import { ChartNoAxesGantt } from "lucide-react";

/** Top-nav tab: the corpus timeline. */
export function ClassicsTab() {
  return (
    <Link
      href="/timeline"
      title="Timeline of the corpus"
      className="hidden items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-text-primary transition-colors hover:bg-background-level1 sm:flex"
    >
      <ChartNoAxesGantt className="h-5 w-5 shrink-0" />
      Timeline
    </Link>
  );
}
