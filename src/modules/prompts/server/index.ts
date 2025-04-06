import { createTRPCRouter } from "@/lib/trpc/init";
import { getAllPromptsUseCase } from "./get-all-prompts-use-case";
import { updatePromptUseCase } from "./update-prompt-use-case";
import { getAllVideosUseCase } from "./get-all-videos-use-case";
import { generateSummaryUseCase } from "./generate-summary-use-case";

export const promptsRouter = createTRPCRouter({
  getAll: getAllPromptsUseCase,
  update: updatePromptUseCase,
  getAllVideos: getAllVideosUseCase,
  generateSummary: generateSummaryUseCase,
});
