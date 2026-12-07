// Next runs this once when the server starts. It brings the database up to date,
// so there is no separate migrate step: `npm run db:generate`, then restart
// `npm run dev`.
export async function register(): Promise<void> {
	if (process.env.NEXT_RUNTIME !== "nodejs") return;

	const { db } = await import("~/server/db");
	const { runMigrations } = await import("~/server/db/migrate");
	await runMigrations(db);
}
