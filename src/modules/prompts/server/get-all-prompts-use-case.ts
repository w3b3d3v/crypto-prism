import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { Prompt } from "@/types/prompt";

export const getAllPromptsUseCase = protectedProcedure.query(async () => {
  const snapshot = await db.collection("prompts").get();

  const prompts = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Prompt[];

  return prompts;
});
