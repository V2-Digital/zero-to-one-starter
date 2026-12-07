import type { TRPCBuiltRouter, TRPCRouterRecord } from "@trpc/server";

import type { Services } from "~/server/api/services";
import { createCallerFactory, type createTRPCRouter } from "~/server/api/trpc";

type Root = ReturnType<typeof createTRPCRouter>["_def"]["_config"]["$types"];

export interface TestCallerOptions {
	services?: { [K in keyof Services]?: Partial<Services[K]> };
}

/** Runs a router on fake services, no module mocks. */
export function createTestCaller<TRecord extends TRPCRouterRecord>(
	router: TRPCBuiltRouter<Root, TRecord>,
	{ services = {} }: TestCallerOptions = {},
) {
	// The one cast: fakes are partial.
	return createCallerFactory(router)({
		services,
		headers: new Headers(),
	} as never);
}
