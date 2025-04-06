import { protectedProcedure } from "@/lib/trpc/init";
import { z } from "zod";

export const generateSummaryUseCase = protectedProcedure
  .input(
    z.object({
      videoId: z.string(),
      prompt: z.string(),
    })
  )
  .output(
    z.object({
      summary: z.string(),
    })
  )
  .mutation(async ({ input }) => {
    const { videoId, prompt } = input;

    const response = await fetch(
      "https://us-central1-weekly-yt-trends.cloudfunctions.net/generate_custom_summary",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          video_id: videoId,
          prompt: prompt,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `API Error: ${response.status} ${response.statusText}. ${
          errorData?.message || ""
        }`
      );
    }

    const result = await response.json();

    if (result && typeof result.summary === "string") {
      return { summary: result.summary };
    } else {
      throw new Error("Invalid response format from summary API.");
    }
  });
