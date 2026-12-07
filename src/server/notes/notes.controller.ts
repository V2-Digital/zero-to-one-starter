import { createNoteDto, deleteNoteDto } from "~/domain/notes/notes.dto";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

/** `api.notes.*`. Each procedure checks input, then makes one service call. */
export const notesController = createTRPCRouter({
	list: publicProcedure.query(({ ctx }) => ctx.services.notes.list()),

	add: publicProcedure
		.input(createNoteDto)
		.mutation(({ ctx, input }) => ctx.services.notes.add(input.body)),

	remove: publicProcedure
		.input(deleteNoteDto)
		.mutation(({ ctx, input }) => ctx.services.notes.remove(input.id)),
});
