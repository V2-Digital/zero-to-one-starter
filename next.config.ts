import type { NextConfig } from "next";

const config: NextConfig = {
	// PGlite loads its own WebAssembly and data files at runtime; bundling breaks that.
	serverExternalPackages: ["@electric-sql/pglite"],
	cacheComponents: true,
	partialPrefetching: true,
	experimental: {
		// On by default since Next 16.5: a new advisory would stop `next build` and
		// write upgrade orders into AGENTS.md. Off so a workshop can't stall mid-build.
		agentUpgrade: false,
	},
	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
				],
			},
		];
	},
};

export default config;
