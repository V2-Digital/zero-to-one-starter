import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { lockDataDir } from "./data-dir-lock";

// Inside the repo, not the OS temp folder: Codex's sandbox may not let tests write there.
const root = join(process.cwd(), ".data", "test");
mkdirSync(root, { recursive: true });
const freshDir = () => join(mkdtempSync(join(root, "lock-")), "pglite");

describe("lockDataDir", () => {
	it("writes this process's pid and allows locking again", () => {
		const dir = freshDir();

		lockDataDir(dir);
		lockDataDir(dir);

		expect(readFileSync(`${dir}.lock`, "utf8")).toBe(String(process.pid));
	});

	it("takes over a lock left by a dead process", () => {
		const dir = freshDir();
		writeFileSync(`${dir}.lock`, "999999999");

		lockDataDir(dir);

		expect(readFileSync(`${dir}.lock`, "utf8")).toBe(String(process.pid));
	});

	it("refuses a folder a live process holds, in plain words", () => {
		const dir = freshDir();
		// pid 1 always exists.
		writeFileSync(`${dir}.lock`, "1");

		expect(() => lockDataDir(dir)).toThrow(/already open in another process/);
		expect(existsSync(`${dir}.lock`)).toBe(true);
	});
});
