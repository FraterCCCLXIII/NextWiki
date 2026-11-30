import { RadioTab } from "./RadioTab";
import { ClassicsTab } from "./ClassicsTab";
import { BibleTab } from "./BibleTab";
import { IndusTab } from "./IndusTab";
import { UserMenu } from "../auth/UserMenu";
import { Suspense } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { ThemeToggle } from "~/components/layout/theme-toggle";
import { PageMetadata } from "./MainLayout";
import { getSettingValue } from "~/lib/utils/settings";
import { getSetting } from "~/lib/services/settings";
import { SearchTrigger } from "./SearchTrigger";
import { KosmoMenu } from "./KosmoMenu";
import { KosmoNavToggle } from "./KosmoNavToggle";
import { AIAssistantTrigger } from "~/components/ai/AIAssistantTrigger";

export async function Header({
  pageMetadata,
}: {
  pageMetadata?: PageMetadata;
}) {
  noStore();
  // Get site title and logo from settings
  const siteLogo = await getSettingValue("site.logo").catch(() => undefined);
  const aiEnabled = await getSetting("ai.enabled").catch(() => false);

  return (
    <header
      className={
        "border-border-default flex h-16 items-center justify-between gap-4 px-4"
      }
    >
      <div className="flex items-center flex-shrink-0 gap-2">
        {/* One menu: Kosmographica, the wiki's own pages, and About */}
        <KosmoMenu siteLogo={siteLogo} />
        {/* show / hide the left nav, right of the menu chevron */}
        <KosmoNavToggle />
        {/* top tab: Space Radio */}
        <RadioTab />
        {/* top tab: corpus timeline */}
        <ClassicsTab />
        {/* top tab: biblical canon timeline */}
        <BibleTab />
        {/* top tab: Indus seals and inscriptions catalogue */}
        <IndusTab />
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-[18.75rem] mx-auto hidden md:block">
        <SearchTrigger variant="full" />
      </div>

      <div className="flex items-center space-x-3 flex-shrink-0">
        <div className="md:hidden">
          <SearchTrigger variant="icon" />
        </div>
        {/* Tags removed from here */}
        {/* {env.NODE_ENV === "development" && <RandomNumberDisplay />} */}
        {aiEnabled && (
          <AIAssistantTrigger pageMetadata={pageMetadata} mode="view" />
        )}
        <ThemeToggle />
        {/* Wrap client components needing session in Suspense */}
        <Suspense
          fallback={
            <div className="h-9 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700"></div>
          }
        >
          <UserMenu />
        </Suspense>
      </div>
    </header>
  );
}
