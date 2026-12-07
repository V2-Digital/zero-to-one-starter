import { describe, expect, it } from "vitest";

import { NotFoundError } from "~/server/errors/domain-errors";
import type { NotesRepository } from "./notes.repository";
import type { Note } from "./notes.schema";
import { NotesService } from "./notes.service";

const note: Note = { id: 1, body: "hello", createdAt: new Date(0) };

// A plain object fake typed against the interface: no module mocking.
function fakeRepository(overrides: Partial<NotesRepository> = {}) {
	const calls: string[] = [];
	const repository: NotesRepository = {
		listNewestFirst: async () => [note],
		create: async (body) => {
			calls.push(`create:${body}`);
			return { ...note, body };
		},
		delete: async (id) => {
			calls.push(`delete:${id}`);
			return true;
		},
		...overrides,
	};
	return { repository, calls };
}

describe("NotesService", () => {
	it("adds a note through the repository", async () => {
		const { repository, calls } = fakeRepository();
		const service = new NotesService({ notesRepository: repository });

		const created = await service.add("buy milk");

		expect(created.body).toBe("buy milk");
		expect(calls).toEqual(["create:buy milk"]);
	});

	it("throws NotFoundError when removing a note that is gone", async () => {
		const { repository } = fakeRepository({ delete: async () => false });
		const service = new NotesService({ notesRepository: repository });

		await expect(service.remove(99)).rejects.toBeInstanceOf(NotFoundError);
	});
});
