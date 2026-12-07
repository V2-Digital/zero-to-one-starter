import { NotesCard } from "./_components/notes-card";

export default function HomePage() {
	return (
		<main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-8 px-6 py-16">
			<header className="flex flex-col gap-3">
				<p className="text-sm font-medium text-muted-foreground">
					Zero to One starter
				</p>
				<h1 className="text-4xl font-semibold tracking-tight text-balance">
					Your prototype starts here
				</h1>
				<p className="text-lg text-muted-foreground">
					Open Codex in this folder and type{" "}
					<code className="rounded bg-muted px-1.5 py-0.5 text-base">
						$zero-to-one
					</code>
					. No idea yet? Start with{" "}
					<code className="rounded bg-muted px-1.5 py-0.5 text-base">
						$problem-discovery
					</code>
					.
				</p>
			</header>
			<NotesCard />
		</main>
	);
}
