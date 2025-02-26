import { Card, Badge } from "@/components/ui";
import { cn, formatDate } from "@/lib/utils";
import { Insight } from "@/types/insight";
import { InsightsSkeleton } from "./insights-skeleton";
import { useRouter } from "next/navigation";

type InsightsSectionProps = {
  filteredInsights: Insight[] | undefined;
  typeView: "list" | "grid";
  isPending: boolean;
};

export const formatInsightType = (type: string): string => {
  switch (type) {
    case "consolidated_weekly":
      return "Consolidated Weekly";
    case "channel":
      return "Channel";
    case "video":
      return "Video";
    default:
      return type;
  }
};

export const InsightsSection = ({
  filteredInsights,
  typeView,
  isPending,
}: InsightsSectionProps) => {
  const router = useRouter();

  if (!filteredInsights?.length && isPending) return <InsightsSkeleton />;

  return (
    <Card
      className={cn(
        typeView === "grid" ? "grid grid-cols-2 gap-8 p-8" : "space-y-10 p-10"
      )}
    >
      {filteredInsights?.map((insight) => (
        <article
          key={insight.id}
          onClick={() => router.push(`/insights/${insight.id}`)}
          className={cn(
            "grid grid-cols-12 pb-8 cursor-pointer relative",
            typeView === "grid"
              ? "pl-6 before:absolute before:left-0 before:top-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-black/10 before:via-emerald-500/30 before:to-black/10 before:opacity-50 hover:before:opacity-100 dark:before:from-white/10 dark:before:via-emerald-400/30 dark:before:to-white/10"
              : "pb-8 before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-gradient-to-r before:from-black/10 before:via-emerald-500/30 before:to-black/10 before:opacity-50 hover:before:opacity-100 dark:before:from-white/10 dark:before:via-emerald-400/30 dark:before:to-white/10"
          )}
        >
          <div className="col-span-3 flex flex-col gap-2">
            <div className="text-sm text-muted-foreground">
              {formatDate(
                insight.created_at._seconds,
                insight.created_at._nanoseconds
              )}
            </div>
            <div className="max-w-fit">
              <Badge variant="active">{formatInsightType(insight.type)}</Badge>
            </div>
          </div>

          <div className="col-span-8 flex flex-col gap-3 max-w-2xl">
            <h2 className="text-xl font-semibold">{insight.title}</h2>
            <p className="text-muted-foreground text-sm line-clamp-4">
              {insight.content}
            </p>
          </div>
        </article>
      ))}
    </Card>
  );
};
