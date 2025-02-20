import React from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/components/ui";

const SkeletonLines = () => {
  return (
    <div className="flex flex-col gap-2">
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  );
};

export const PromptCardsSkeleton = () => {
  return (
    <div className="flex flex-col gap-8 w-full">
      {[...Array(3)].map((_, i) => (
        <Card
          key={`skeleton-${i}`}
          x-chunk="dashboard-04-chunk-1"
          className="w-full"
        >
          <CardHeader>
            <CardTitle>
              <Skeleton className="h-6 w-1/2" />
            </CardTitle>
            <CardDescription>
              <Skeleton className="h-4 w-1/3" />
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <SkeletonLines />
          </CardContent>

          <CardFooter className="border-t px-6 py-4 flex items-center justify-between">
            <Button disabled>Edit</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
