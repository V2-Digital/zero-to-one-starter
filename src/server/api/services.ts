import { db } from "~/server/db";
import { DrizzleNotesRepository } from "~/server/notes/notes.repository";
import { NotesService } from "~/server/notes/notes.service";

// One instance per service, shared by every request. The only place that
// builds repositories and services and hands them the real `db`.
export const services = {
	notes: new NotesService({
		notesRepository: new DrizzleNotesRepository({ db }),
	}),
};

export type Services = typeof services;
