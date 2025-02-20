import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { Insight } from "@/types/insight";

export const getAllInsightsUseCase = protectedProcedure.query(async () => {
  const insightsCollection = await db.collection("insights").get();

  const insights = insightsCollection.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Insight[];

  return insights;
});
