import { closeSync, openSync, readFileSync, rmSync, writeSync } from "node:fs";

/**
 * Claims the database folder for this process, or throws a plain-English error
 * if another live process holds it. Two PGlites on one folder corrupt it, and
 * a second `npm run dev` quietly moves to port 3001, so this is easy to hit.
 */
export function lockDataDir(dir: string): void {
	const lockPath = `${dir}.lock`;
	if (!tryCreate(lockPath)) {
		const holder = Number(readFileSync(lockPath, "utf8"));
		if (holder === process.pid) return;
		if (isAlive(holder)) {
			throw new Error(
				`The database in ${dir} is already open in another process (pid ${holder}). ` +
					"Stop the other `npm run dev` (or Drizzle Studio) first, then try again.",
			);
		}
		// Left behind by a process that crashed or was killed.
		rmSync(lockPath, { force: true });
		if (!tryCreate(lockPath)) throw new Error(`Could not lock ${dir}.`);
	}
	process.once("exit", () => rmSync(lockPath, { force: true }));
}

function tryCreate(lockPath: string): boolean {
	try {
		const fd = openSync(lockPath, "wx");
		writeSync(fd, String(process.pid));
		closeSync(fd);
		return true;
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "EEXIST") return false;
		throw error;
	}
}

function isAlive(pid: number): boolean {
	if (!Number.isInteger(pid) || pid <= 0) return false;
	try {
		process.kill(pid, 0);
		return true;
	} catch (error) {
		// EPERM: it exists but belongs to someone else.
		return (error as NodeJS.ErrnoException).code === "EPERM";
	}
}
