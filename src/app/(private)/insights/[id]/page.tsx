"use client";
import React from "react";
import { Badge, MarkdownViewer, TracingBeam, Skeleton } from "@/components/ui";
import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { formatDate } from "@/lib/utils";

const InsightSkeleton = () => (
  <TracingBeam className="px-6">
    <div className="max-w-2xl mx-auto antialiased pt-7 relative">
      <div className="mb-10 text-center">
        <div className="flex justify-center items-center gap-5 mb-7">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-5 w-24" />
        </div>

        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4 mx-auto" />
          <Skeleton className="h-6 w-2/3 mx-auto" />
        </div>
      </div>

      <div className="space-y-3">
        {[...Array(15)].map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  </TracingBeam>
);

const Page = () => {
  const params = useParams();
  const id = params.id as string;
  const { data: insight, isPending } = trpc.insights.getById.useQuery({ id });

  if (!insight || isPending) return <InsightSkeleton />;

  return (
    <div className="pt-20">
      <TracingBeam key={id}>
        <div className="max-w-2xl mx-auto antialiased pt-7 relative">
          <div className="mb-10 text-center">
            <div className="flex justify-center items-center gap-5 mb-7">
              <Badge variant={"default"} className="rounded-full">
                {insight.type}
              </Badge>

              <p className="text-xl font-semibold">{insight.name}</p>

              <p className="text-sm text-muted-foreground">
                {formatDate(
                  insight.created_at._seconds,
                  insight.created_at._nanoseconds
                )}
              </p>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold">{insight.title}</h1>
              <p className="text-md mb-4 text-muted-foreground">
                {insight.description}
              </p>
            </div>
          </div>

          <div className="text-sm prose prose-sm dark:prose-invert">
            <MarkdownViewer content={insight.summary} />
          </div>
        </div>
      </TracingBeam>
    </div>
  );
};

export default Page;
