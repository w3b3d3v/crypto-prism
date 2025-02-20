import { auth } from "@/lib/auth";
import { db } from "@/lib/firebase";
import { rateLimit } from "@/lib/rate-limit";
import { initTRPC, TRPCError } from "@trpc/server";
import { cache } from "react";
import superjson from "superjson";

export const createTRPCContext = cache(async () => {
  const session = await auth();

  return {
    session,
  };
});

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(async (opts) => {
  const { ctx } = opts;
  if (!ctx.session) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  const userRef = db.collection("users").doc(ctx.session.user.id);
  const userDoc = await userRef.get();
  if (!userDoc.exists) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  const user = {
    id: userDoc.id,
    ...userDoc.data(),
  };

  const { success } = await rateLimit.limit(user.id);
  if (!success) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS" });
  }

  return opts.next({
    ctx: {
      ...ctx,
      user,
    },
  });
});
