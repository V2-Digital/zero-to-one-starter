import { desc, eq } from "drizzle-orm";

import type { Db } from "~/server/db";
import { type Note, notes } from "./notes.schema";

export interface NotesRepository {
	listNewestFirst(): Promise<Note[]>;
	create(body: string): Promise<Note>;
	/** True if a row was deleted. */
	delete(id: number): Promise<boolean>;
}

export interface DrizzleNotesRepositoryDeps {
	db: Db;
}

export class DrizzleNotesRepository implements NotesRepository {
	private readonly db: Db;

	constructor({ db }: DrizzleNotesRepositoryDeps) {
		this.db = db;
	}

	async listNewestFirst(): Promise<Note[]> {
		return this.db
			.select()
			.from(notes)
			.orderBy(desc(notes.createdAt), desc(notes.id));
	}

	async create(body: string): Promise<Note> {
		const [row] = await this.db.insert(notes).values({ body }).returning();
		if (!row) throw new Error("Failed to create note.");
		return row;
	}

	async delete(id: number): Promise<boolean> {
		const rows = await this.db
			.delete(notes)
			.where(eq(notes.id, id))
			.returning({ id: notes.id });
		return rows.length > 0;
	}
}
