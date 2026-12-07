import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

import type { Db } from "~/server/db";
import { runMigrations } from "~/server/db/migrate";
import { schema } from "~/server/db/schema";

/** A fresh in-memory Postgres with every migration applied. One per test file is plenty. */
export async function createTestDb(): Promise<Db> {
	const db = drizzle({ client: new PGlite(), schema });
	await runMigrations(db);
	return db;
}
