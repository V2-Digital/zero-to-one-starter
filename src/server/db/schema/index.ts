import * as notes from "~/server/notes/notes.schema";

// Merged table set handed to `drizzle()`. Re-export every domain `*.schema.ts`
// here too: drizzle-kit finds them by glob, but `db` only sees this object.
export const schema = { ...notes };
