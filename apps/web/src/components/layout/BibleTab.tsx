import Link from "next/link";
import { BookOpen } from "lucide-react";

/** Top-nav tab: the biblical canon timeline. */
export function BibleTab() {
  return (
    <Link
      href="/bible"
      title="Timeline of the books of the Bible"
      className="hidden items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-text-primary transition-colors hover:bg-background-level1 sm:flex"
    >
      <BookOpen className="h-5 w-5 shrink-0" />
      Bible
    </Link>
  );
}
