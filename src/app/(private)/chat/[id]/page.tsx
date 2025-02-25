"use client";
import React from "react";
import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

const Page = () => {
  const params = useParams();
  const id = params.id as string;
  const { data: insight, isPending } = trpc.insights.getById.useQuery({ id });

  if (!insight || isPending) return <h1>Loading...</h1>;

  return <div className="pt-20">Insights</div>;
};

export default Page;
