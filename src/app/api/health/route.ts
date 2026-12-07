import { sql } from "drizzle-orm";
import { connection } from "next/server";

import { db } from "~/server/db";

// A quick "is the database up?" check: open /api/health in the browser.
export async function GET(): Promise<Response> {
	// Run per request, never prerendered at `next build`. Outside the try: a
	// catch would swallow the prerender bail-out.
	await connection();
	try {
		await db.execute(sql`select 1`);
		return Response.json({ ok: true });
	} catch (error) {
		console.error("health check failed", error);
		return Response.json({ ok: false }, { status: 503 });
	}
}
