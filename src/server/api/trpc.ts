/**
 * tRPC init, middleware and procedure builders. Request context lives in `context.ts`.
 *
 * The context is imported as a type only, so loading this file (and so any router) never loads
 * the DB — router tests need no stubs.
 */

import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { flattenError, ZodError } from "zod";

import type { Context } from "~/server/api/context";
import {
	ConflictError,
	InvalidInputError,
	NotFoundError,
} from "~/server/errors/domain-errors";

// Zod failures ship flattened so the client can show field errors.
const t = initTRPC.context<Context>().create({
	transformer: superjson,
	errorFormatter({ shape, error }) {
		return {
			...shape,
			data: {
				...shape.data,
				zodError:
					error.cause instanceof ZodError ? flattenError(error.cause) : null,
			},
		};
	},
});

export const createCallerFactory = t.createCallerFactory;

export const createTRPCRouter = t.router;

/**
 * Simulates production network latency in dev only, so local work surfaces the
 * waterfalls a fast localhost hides.
 */
const devLatencyMiddleware = t.middleware(async ({ next }) => {
	if (t._config.isDev) {
		const waitMs = Math.floor(Math.random() * 400) + 100;
		await new Promise((resolve) => setTimeout(resolve, waitMs));
	}
	return next();
});

/**
 * Services throw transport-free domain errors; this is the one place they become
 * codes. Only a raw throw (tRPC wraps it as a 500) is mapped; a deliberate
 * TRPCError keeps its code even if its cause is a domain error.
 */
const errorMappingMiddleware = t.middleware(async ({ next }) => {
	const result = await next();
	if (result.ok || result.error.code !== "INTERNAL_SERVER_ERROR") return result;
	const { cause } = result.error;
	if (cause instanceof NotFoundError) throw mappedError("NOT_FOUND", cause);
	if (cause instanceof ConflictError) throw mappedError("CONFLICT", cause);
	if (cause instanceof InvalidInputError) {
		throw mappedError("BAD_REQUEST", cause);
	}
	return result;
});

function mappedError(code: TRPCError["code"], cause: Error): TRPCError {
	const error = new TRPCError({ code, message: cause.message, cause });
	// Keep the real throw site, as tRPC's own wrap does, or traces point here.
	if (cause.stack) error.stack = cause.stack;
	return error;
}

/** No Login needed. */
export const publicProcedure = t.procedure
	.use(devLatencyMiddleware)
	.use(errorMappingMiddleware);
