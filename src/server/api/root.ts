import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";
import { notesController } from "~/server/notes/notes.controller";

/** Every tRPC controller, keyed by client path (`api.<key>.*`); renaming a key breaks callers. */
export const appRouter = createTRPCRouter({
	notes: notesController,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
