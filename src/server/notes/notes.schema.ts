import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const notes = pgTable("notes", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	body: text().notNull(),
	createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export type Note = typeof notes.$inferSelect;
