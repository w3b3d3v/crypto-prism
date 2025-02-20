import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { Insight } from "@/types/insight";
import { z } from "zod";

export const getByIdInsightsUseCase = protectedProcedure
  .input(
    z.object({
      id: z.string().min(1, "ID is required"),
    })
  )
  .query(async ({ input }) => {
    const insightRef = db.collection("insights").doc(input.id);
    const insightSnapshot = await insightRef.get();

    if (!insightSnapshot.exists) {
      throw new Error("Insight not found");
    }

    return {
      id: insightSnapshot.id,
      ...insightSnapshot.data(),
    } as Insight;
  });
