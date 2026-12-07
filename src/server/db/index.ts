import { mkdirSync } from "node:fs";

import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

import { env } from "~/env";
import { lockDataDir } from "./data-dir-lock";
import { schema } from "./schema";

// PGlite is Postgres running inside this Node process. Only one process may
// open the data folder at a time, so `next build` (several workers) gets a
// throwaway in-memory database instead.
const isBuild = process.env.NEXT_PHASE === "phase-production-build";

// One database per process, shared by every copy of this module: dev HMR
// re-runs it, and Next loads it separately for instrumentation and routes.
const globalForDb = globalThis as unknown as { pglite: PGlite | undefined };

function open(): PGlite {
	if (isBuild) return new PGlite();
	// PGlite creates the last folder but not its parents.
	mkdirSync(env.DATABASE_DIR, { recursive: true });
	lockDataDir(env.DATABASE_DIR);
	return new PGlite(env.DATABASE_DIR);
}

/**
 * Opens the database on the first query, not on import. `next dev` imports
 * route modules in short-lived worker processes to inspect them; opening there
 * would fight the main server for the folder.
 */
function openOnFirstUse(): PGlite {
	return new Proxy({} as PGlite, {
		get(_target, property) {
			globalForDb.pglite ??= open();
			const real = globalForDb.pglite;
			const value = Reflect.get(real, property, real);
			return typeof value === "function" ? value.bind(real) : value;
		},
	});
}

export const db = drizzle({ client: openOnFirstUse(), schema });

export type Db = typeof db;
