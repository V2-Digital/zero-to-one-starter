import "~/styles/globals.css";

import type { Metadata } from "next";
import { Toaster } from "sonner";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
	title: "Zero to One",
	description: "A local starter for building a prototype with Codex.",
	icons: {
		icon: [
			{
				url: "/favicons/favicon-16x16.png",
				sizes: "16x16",
				type: "image/png",
			},
			{
				url: "/favicons/favicon-32x32.png",
				sizes: "32x32",
				type: "image/png",
			},
		],
		shortcut: {
			url: "/favicons/favicon.ico",
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body>
				<TRPCReactProvider>{children}</TRPCReactProvider>
				<Toaster />
			</body>
		</html>
	);
}
