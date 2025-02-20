import { createTRPCRouter } from "@/lib/trpc/init";
import { createSourceUseCase } from "./create-source-use-case";
import { getAllSourcesUseCase } from "./get-all-sources-use-case";
import { deleteSourceUseCase } from "./delete-source-use-case";

export const sourcesRouter = createTRPCRouter({
  getAll: getAllSourcesUseCase,
  create: createSourceUseCase,
  delete: deleteSourceUseCase,
});
