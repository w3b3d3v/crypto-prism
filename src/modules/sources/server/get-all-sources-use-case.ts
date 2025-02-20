import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { Channel } from "@/types/channel";

export const getAllSourcesUseCase = protectedProcedure.query(async () => {
  const snapshot = await db.collection("channels").get();

  const channels = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Channel[];

  return channels;
});
