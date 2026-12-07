import { services } from "~/server/api/services";

/**
 * No raw DB handle: procedures reach data only through `ctx.services`.
 *
 * @see https://trpc.io/docs/server/context
 */
export const createTRPCContext = async (opts: { headers: Headers }) => {
	return {
		services,
		...opts,
	};
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
