import { z } from "zod";

/** Input to add a note. Shared by the form and the server, so both check the same rules. */
export const createNoteDto = z.object({
	body: z.string().trim().min(1, "Write something first.").max(500),
});

export type CreateNoteDto = z.infer<typeof createNoteDto>;

export const deleteNoteDto = z.object({ id: z.number().int().positive() });
