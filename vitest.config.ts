import { defineConfig } from "vitest/config";

export default defineConfig({
	resolve: { tsconfigPaths: true },
	test: {
		// Modules that import ~/env would otherwise validate it; tests need no .env.
		env: { SKIP_ENV_VALIDATION: "1" },
		// Undo vi.stubEnv after each test so one test can't leak into the next.
		unstubEnvs: true,
		// Split by extension: `.test.ts` runs in Node, `.test.tsx` in a fake browser (jsdom).
		projects: [
			{
				extends: true,
				test: {
					name: "unit",
					environment: "node",
					include: ["src/**/*.test.ts"],
				},
			},
			{
				extends: true,
				test: {
					name: "component",
					environment: "jsdom",
					include: ["src/**/*.test.tsx"],
					setupFiles: ["./src/test/setup-dom.ts"],
				},
			},
		],
	},
});
