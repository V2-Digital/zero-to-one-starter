import type { Config } from "drizzle-kit";

export default {
	schema: "./src/server/**/*.schema.ts",
	out: "./drizzle",
	dialect: "postgresql",
	// Studio opens this folder. Stop `npm run dev` first: only one process may open it.
	driver: "pglite",
	dbCredentials: { url: process.env.DATABASE_DIR ?? ".data/pglite" },
} satisfies Config;
