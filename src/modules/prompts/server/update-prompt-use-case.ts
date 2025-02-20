import { protectedProcedure } from "@/lib/trpc/init";
import { db } from "@/lib/firebase";
import { z } from "zod";

export const updatePromptUseCase = protectedProcedure
  .input(
    z.object({
      id: z.string(),
      promptType: z.enum([
        "video_summary_prompt",
        "channel_weekly_summary_prompt",
        "master_weekly_summary_prompt",
      ]),
      content: z.string(),
    })
  )
  .mutation(async ({ input }) => {
    const promptRef = db.collection("prompts").doc(input.id);

    await promptRef.update({
      [input.promptType]: input.content,
    });

    const updatedDoc = await promptRef.get();

    return { id: updatedDoc.id, ...updatedDoc.data() };
  });
