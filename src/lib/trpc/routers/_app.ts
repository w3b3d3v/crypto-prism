import { promptsRouter } from "@/modules/prompts/server";
import { createTRPCRouter } from "../init";
import { sourcesRouter } from "@/modules/sources/server";
import { insightsRouter } from "@/modules/insights/server";

export const appRouter = createTRPCRouter({
  sources: sourcesRouter,
  prompts: promptsRouter,
  insights: insightsRouter,
});

export type AppRouter = typeof appRouter;
