import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { z } from "zod";

export const deleteSourceUseCase = protectedProcedure
  .input(
    z.object({
      id: z.string().min(1),
    })
  )
  .mutation(async ({ input }) => {
    await db.collection("channels").doc(input.id).delete();

    return {
      id: input.id,
    };
  });
