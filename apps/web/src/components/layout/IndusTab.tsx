import Link from "next/link";
import { Stamp } from "lucide-react";

/** Top-nav tab: the Indus seals and inscriptions catalogue. */
export function IndusTab() {
  return (
    <Link
      href="/indus"
      title="Catalogue of Indus seals and inscriptions"
      className="hidden items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-text-primary transition-colors hover:bg-background-level1 sm:flex"
    >
      <Stamp className="h-5 w-5 shrink-0" />
      Indus
    </Link>
  );
}
