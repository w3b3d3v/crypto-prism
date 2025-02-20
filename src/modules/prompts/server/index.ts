import { createTRPCRouter } from "@/lib/trpc/init";
import { getAllPromptsUseCase } from "./get-all-prompts-use-case";
import { updatePromptUseCase } from "./update-prompt-use-case";

export const promptsRouter = createTRPCRouter({
  getAll: getAllPromptsUseCase,
  update: updatePromptUseCase,
});
