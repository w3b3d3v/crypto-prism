import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { z } from "zod";

export const createChatUseCase = protectedProcedure
  .input(
    z.object({
      title: z.string().optional(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    const userId = ctx.session?.user.id;

    try {
      const docRef = await db.collection("chats").add({
        userId,
        title: input.title || "New chat",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      return { id: docRef.id };
    } catch (error) {
      console.error("Error creating chat:", error);
      throw new Error("Failed to create chat");
    }
  });
