import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
	server: {
		/** Folder PGlite keeps the database in. Delete it (`npm run db:reset`) to start again. */
		DATABASE_DIR: z.string().default(".data/pglite"),
		NODE_ENV: z
			.enum(["development", "test", "production"])
			.default("development"),
	},

	client: {},

	// Next inlines only literal `process.env.X` reads, so each var is listed by hand.
	runtimeEnv: {
		DATABASE_DIR: process.env.DATABASE_DIR,
		NODE_ENV: process.env.NODE_ENV,
	},
	/** Unit tests run with no real env. */
	skipValidation: !!process.env.SKIP_ENV_VALIDATION,
	/** `FOO=` in `.env` counts as unset, so the default applies. */
	emptyStringAsUndefined: true,
});
