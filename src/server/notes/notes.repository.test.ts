import { beforeEach, describe, expect, it } from "vitest";

import type { Db } from "~/server/db";
import { createTestDb } from "~/server/db/test-db";
import { DrizzleNotesRepository } from "./notes.repository";
import { notes } from "./notes.schema";

// Real Postgres (PGlite, in memory) with the real migrations: checks the SQL, not a mock.
let db: Db;
let repository: DrizzleNotesRepository;

beforeEach(async () => {
	db ??= await createTestDb();
	await db.delete(notes);
	repository = new DrizzleNotesRepository({ db });
});

describe("DrizzleNotesRepository", () => {
	it("creates a note and lists newest first", async () => {
		await repository.create("first");
		await repository.create("second");

		const bodies = (await repository.listNewestFirst()).map((n) => n.body);

		expect(bodies).toEqual(["second", "first"]);
	});

	it("deletes a note and reports whether it existed", async () => {
		const note = await repository.create("bye");

		await expect(repository.delete(note.id)).resolves.toBe(true);
		await expect(repository.delete(note.id)).resolves.toBe(false);
		await expect(repository.listNewestFirst()).resolves.toEqual([]);
	});
});
