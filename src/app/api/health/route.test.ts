import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The db is stubbed so this tests the 200/503 mapping, not a live database.
const { execute } = vi.hoisted(() => ({
	execute: vi.fn<() => Promise<unknown>>(async () => [{ "?column?": 1 }]),
}));
vi.mock("~/server/db", () => ({ db: { execute } }));
// `connection()` throws outside a Next request scope, so stub it.
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

const { GET } = await import("./route");

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.restoreAllMocks());

describe("GET /api/health", () => {
	it("200s when the database answers", async () => {
		const response = await GET();

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toEqual({ ok: true });
	});

	it("503s with ok: false when the database fails", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		execute.mockRejectedValueOnce(new Error("boom"));

		const response = await GET();

		expect(response.status).toBe(503);
		await expect(response.json()).resolves.toEqual({ ok: false });
	});
});
