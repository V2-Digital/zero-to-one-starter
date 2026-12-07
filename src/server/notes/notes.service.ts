import { NotFoundError } from "~/server/errors/domain-errors";
import type { NotesRepository } from "./notes.repository";
import type { Note } from "./notes.schema";

export interface NotesServiceDeps {
	notesRepository: NotesRepository;
}

/** Business rules for notes. Throws domain errors, never tRPC errors. */
export class NotesService {
	private readonly notesRepository: NotesRepository;

	constructor({ notesRepository }: NotesServiceDeps) {
		this.notesRepository = notesRepository;
	}

	list(): Promise<Note[]> {
		return this.notesRepository.listNewestFirst();
	}

	add(body: string): Promise<Note> {
		return this.notesRepository.create(body);
	}

	async remove(id: number): Promise<void> {
		const deleted = await this.notesRepository.delete(id);
		if (!deleted) throw new NotFoundError("That note is already gone.");
	}
}
