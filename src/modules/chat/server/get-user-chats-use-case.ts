import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";

export const getUserChatsUseCase = protectedProcedure.query(async ({ ctx }) => {
  const userId = ctx.session?.user.id;

  try {
    const chatsRef = db.collection("chats");
    const query = chatsRef
      .where("userId", "==", userId)
      .orderBy("updatedAt", "desc");

    const chatsSnapshot = await query.get();

    const chats = chatsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return { chats };
  } catch (error) {
    console.error("Error fetching user chats:", error);
    throw new Error("Failed to fetch user chats");
  }
});
