import { migrate } from "drizzle-orm/pglite/migrator";

import type { Db } from "~/server/db";

/** Applies every pending `drizzle/*.sql` migration. Safe to run again: applied ones are skipped. */
export async function runMigrations(db: Db): Promise<void> {
	await migrate(db, { migrationsFolder: "./drizzle" });
}
