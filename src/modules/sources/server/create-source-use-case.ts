import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { z } from "zod";
import { CreateChannelDTO, Channel } from "@/types/channel";

export const createSourceUseCase = protectedProcedure
  .input(
    z.object({
      title: z.string().min(1),
      platform: z.enum(["YOUTUBE"]),
      url: z.string().url(),
    })
  )
  .mutation(async ({ input }) => {
    const newChannel: CreateChannelDTO = {
      ...input,
      status: "PENDING",
      description: "",
      has_weekly_summary: false,
      subscriber_count: "0",
      channel_id: "",
      video_count: "0",
      view_count: "0",
      weekly_summary: "",
      created_at: new Date(),
      updated_at: new Date(),
    };

    const docRef = await db.collection("channels").add(newChannel);

    return {
      id: docRef.id,
      ...newChannel,
    } as unknown as Channel;
  });
