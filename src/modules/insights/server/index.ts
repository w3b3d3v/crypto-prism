import { createTRPCRouter } from "@/lib/trpc/init";
import { getAllInsightsUseCase } from "./get-all-insights-use-case";
import { getByIdInsightsUseCase } from "./get-by-id-insight-use-case";

export const insightsRouter = createTRPCRouter({
  getAll: getAllInsightsUseCase,
  getById: getByIdInsightsUseCase,
});
