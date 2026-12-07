import { TRPCError } from "@trpc/server";
import { describe, expect, it, vi } from "vitest";

import { createTestCaller } from "~/server/api/test-caller";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import {
	ConflictError,
	InvalidInputError,
	NotFoundError,
} from "~/server/errors/domain-errors";

const notFound = new NotFoundError("gone");
const conflict = new ConflictError("taken");
const invalid = new InvalidInputError("bad path");

const router = createTRPCRouter({
	ok: publicProcedure.query(() => "result"),
	badWithMessage: publicProcedure.query(() => {
		throw new TRPCError({ code: "BAD_REQUEST", message: "nope" });
	}),
	badWithDomainCause: publicProcedure.query(() => {
		throw new TRPCError({
			code: "BAD_REQUEST",
			message: "nope",
			cause: notFound,
		});
	}),
	notFound: publicProcedure.query(() => {
		throw notFound;
	}),
	conflict: publicProcedure.query(() => {
		throw conflict;
	}),
	invalid: publicProcedure.query(() => {
		throw invalid;
	}),
	plain: publicProcedure.query(() => {
		throw new Error("plain");
	}),
	services: publicProcedure.query(({ ctx }) => ctx.services),
});

const caller = () => createTestCaller(router);

describe("dev latency (default test env is dev)", () => {
	it("resolves after the artificial delay and passes the result through", async () => {
		const start = Date.now();
		const result = await caller().ok();
		expect(result).toBe("result");
		expect(Date.now() - start).toBeGreaterThanOrEqual(100);
	});
});

describe("production has no artificial delay", () => {
	it("resolves in well under the dev floor", async () => {
		vi.resetModules();
		vi.stubEnv("NODE_ENV", "production");
		const trpc = await import("~/server/api/trpc");
		const testCaller = await import("~/server/api/test-caller");
		const prodRouter = trpc.createTRPCRouter({
			ok: trpc.publicProcedure.query(() => "result"),
		});

		const start = Date.now();
		await expect(testCaller.createTestCaller(prodRouter).ok()).resolves.toBe(
			"result",
		);
		expect(Date.now() - start).toBeLessThan(50);
	});
});

describe("error mapping", () => {
	it("maps a NotFoundError to NOT_FOUND, keeping its message and cause", async () => {
		await expect(caller().notFound()).rejects.toMatchObject({
			code: "NOT_FOUND",
			message: "gone",
			cause: notFound,
		});
	});

	it("maps a ConflictError to CONFLICT, keeping its message and cause", async () => {
		await expect(caller().conflict()).rejects.toMatchObject({
			code: "CONFLICT",
			message: "taken",
			cause: conflict,
		});
	});

	it("maps an InvalidInputError to BAD_REQUEST, keeping its message and cause", async () => {
		await expect(caller().invalid()).rejects.toMatchObject({
			code: "BAD_REQUEST",
			message: "bad path",
			cause: invalid,
		});
	});

	it("keeps the domain error's stack so traces show where it was thrown", async () => {
		const error = await caller()
			.conflict()
			.catch((e: unknown) => e);
		expect((error as Error).stack).toBe(conflict.stack);
	});

	it("leaves an unknown Error as INTERNAL_SERVER_ERROR", async () => {
		await expect(caller().plain()).rejects.toMatchObject({
			code: "INTERNAL_SERVER_ERROR",
		});
	});

	it("passes a deliberate TRPCError through unchanged", async () => {
		await expect(caller().badWithMessage()).rejects.toMatchObject({
			code: "BAD_REQUEST",
			message: "nope",
		});
	});

	it("keeps a deliberate TRPCError's code even when its cause is a domain error", async () => {
		await expect(caller().badWithDomainCause()).rejects.toMatchObject({
			code: "BAD_REQUEST",
			message: "nope",
		});
	});
});

describe("createTestCaller", () => {
	it("hands the given services to the procedure as ctx.services", async () => {
		const services = {};

		await expect(
			createTestCaller(router, { services }).services(),
		).resolves.toBe(services);
	});
});
