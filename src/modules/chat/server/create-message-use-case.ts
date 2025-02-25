import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { z } from "zod";

export const createMessageUseCase = protectedProcedure
  .input(
    z.object({
      chatId: z.string(),
      content: z.string(),
      role: z.enum(["user", "assistant", "system"]),
    })
  )
  .mutation(async ({ input, ctx }) => {
    const userId = ctx.session?.user.id;

    try {
      const chatDoc = await db.collection("chats").doc(input.chatId).get();

      if (!chatDoc.exists) {
        throw new Error("Chat not found");
      }

      const chatData = chatDoc.data();
      if (chatData?.userId !== userId) {
        throw new Error("Unauthorized");
      }

      // Adicionar mensagem à subcoleção de mensagens do chat
      const messageRef = await db
        .collection("chats")
        .doc(input.chatId)
        .collection("messages")
        .add({
          content: input.content,
          role: input.role,
          createdAt: new Date().toISOString(),
        });

      // Atualizar o timestamp do chat
      await db.collection("chats").doc(input.chatId).update({
        updatedAt: new Date().toISOString(),
      });

      return { id: messageRef.id };
    } catch (error) {
      console.error("Error creating message:", error);
      throw new Error("Failed to create message");
    }
  });
