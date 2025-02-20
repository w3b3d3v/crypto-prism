import { Card, Skeleton } from "@/components/ui";

export const InsightsSkeleton = () => (
  <Card className="space-y-10 p-10">
    {Array.from({ length: 3 }).map((_, index) => (
      <article
        key={index}
        className="grid grid-cols-12 cursor-pointer relative pb-8 before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-gradient-to-r before:from-black/10 before:via-emerald-500/30 before:to-black/10 before:opacity-50 hover:before:opacity-100 dark:before:from-white/10 dark:before:via-emerald-400/30 dark:before:to-white/10"
      >
        <div className="col-span-3 flex flex-col gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>

        <div className="col-span-8 flex flex-col gap-3 max-w-2xl">
          <Skeleton className="h-6 w-80" />
          <Skeleton className="h-4 w-64" />
        </div>
      </article>
    ))}
  </Card>
);
