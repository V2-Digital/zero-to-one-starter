import { describe, expect, it } from "vitest";

import { createTestCaller } from "~/server/api/test-caller";
import { NotFoundError } from "~/server/errors/domain-errors";
import { notesController } from "./notes.controller";

describe("notesController", () => {
	it("trims the body before calling the service", async () => {
		const added: string[] = [];
		const caller = createTestCaller(notesController, {
			services: {
				notes: {
					add: async (body) => {
						added.push(body);
						return { id: 1, body, createdAt: new Date(0) };
					},
				},
			},
		});

		await caller.add({ body: "  hello  " });

		expect(added).toEqual(["hello"]);
	});

	it("rejects an empty note before reaching the service", async () => {
		const caller = createTestCaller(notesController, {
			services: { notes: {} },
		});

		await expect(caller.add({ body: "   " })).rejects.toMatchObject({
			code: "BAD_REQUEST",
		});
	});

	it("maps NotFoundError to NOT_FOUND", async () => {
		const caller = createTestCaller(notesController, {
			services: {
				notes: {
					remove: async () => {
						throw new NotFoundError("That note is already gone.");
					},
				},
			},
		});

		await expect(caller.remove({ id: 7 })).rejects.toMatchObject({
			code: "NOT_FOUND",
			message: "That note is already gone.",
		});
	});
});
