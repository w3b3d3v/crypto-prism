"use client";
import { useState } from "react";
import { List, Grid2X2, SortDesc, Check } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui";
import { trpc } from "@/lib/trpc/client";
import { InsightsSection } from "@/modules/insights/ui/insights-section";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/components/ui";
import { Insight } from "@/types/insight";

const Page = () => {
  const [typeView, setTypeView] = useState<"list" | "grid">("list");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const { data: insights, isPending } = trpc.insights.getAll.useQuery();

  const filterInsights = (type: string) => {
    if (type === "all") return insights;
    if (type === "video")
      return insights?.filter((insight) => insight.type === "video");
    if (type === "channel")
      return insights?.filter((insight) =>
        ["channel_weekly", "master_weekly"].includes(insight.type)
      );
    return [];
  };

  const sortInsights = (insights: Insight[]) => {
    return [...insights].sort((a, b) => {
      const dateA = new Date(a.created_at._seconds * 1000);
      const dateB = new Date(b.created_at._seconds * 1000);

      return sortOrder === "newest"
        ? dateB.getTime() - dateA.getTime()
        : dateA.getTime() - dateB.getTime();
    });
  };

  return (
    <div className="min-h-screen mt-24 px-16">
      <h1 className="text-3xl font-semibold mb-5">Feed</h1>

      <div className="flex justify-between items-center mb-3">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center gap-4 px-1">
            <TabsList className=" font-semibold">
              <TabsTrigger className=" font-semibold text-sm" value="all">
                All
              </TabsTrigger>

              <TabsTrigger className=" font-semibold text-sm" value="video">
                Video
              </TabsTrigger>

              <TabsTrigger className=" font-semibold text-sm" value="channel">
                Weekly
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost">
                    <SortDesc className="size-4 mr-2" />
                    Sort
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="space-y-1">
                    <DropdownMenuCheckboxItem
                      checked={sortOrder === "newest"}
                      onCheckedChange={(checked) =>
                        checked && setSortOrder("newest")
                      }
                      className="pl-8"
                    >
                      <Check
                        className={`size-4 absolute left-2 ${
                          sortOrder === "newest" ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      Newest
                    </DropdownMenuCheckboxItem>

                    <DropdownMenuCheckboxItem
                      checked={sortOrder === "oldest"}
                      onCheckedChange={(checked) =>
                        checked && setSortOrder("oldest")
                      }
                      className="pl-8"
                    >
                      <Check
                        className={`size-4 absolute left-2 ${
                          sortOrder === "oldest" ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      Oldest
                    </DropdownMenuCheckboxItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="flex gap-2">
                <Button
                  size="icon"
                  variant={typeView === "list" ? "secondary" : "ghost"}
                  onClick={() => setTypeView("list")}
                  className={
                    typeView === "list"
                      ? "text-black dark:text-white"
                      : "text-muted-foreground"
                  }
                >
                  <List className="size-4" />
                </Button>

                <Button
                  size="icon"
                  variant={typeView === "grid" ? "secondary" : "ghost"}
                  onClick={() => setTypeView("grid")}
                  className={
                    typeView === "grid"
                      ? "text-black dark:text-white"
                      : "text-muted-foreground"
                  }
                >
                  <Grid2X2 className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          <TabsContent value="all">
            <InsightsSection
              filteredInsights={sortInsights(filterInsights("all") || [])}
              isPending={isPending}
              typeView={typeView}
            />
          </TabsContent>

          <TabsContent value="video">
            <InsightsSection
              filteredInsights={sortInsights(filterInsights("video") || [])}
              isPending={isPending}
              typeView={typeView}
            />
          </TabsContent>

          <TabsContent value="channel">
            <InsightsSection
              filteredInsights={sortInsights(filterInsights("channel") || [])}
              isPending={isPending}
              typeView={typeView}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Page;
