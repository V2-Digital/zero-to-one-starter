"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

/** The example feature: proves page → tRPC → service → repository → database works. */
export function NotesCard() {
	const [body, setBody] = useState("");
	const utils = api.useUtils();
	const notes = api.notes.list.useQuery();
	const add = api.notes.add.useMutation({
		onSuccess: async () => {
			setBody("");
			await utils.notes.list.invalidate();
		},
	});
	const remove = api.notes.remove.useMutation({
		onSuccess: () => utils.notes.list.invalidate(),
	});

	return (
		<section className="flex flex-col gap-4 rounded-xl border p-6">
			<div className="flex flex-col gap-1">
				<h2 className="text-lg font-semibold">Example: notes</h2>
				<p className="text-sm text-muted-foreground">
					Add a note, then refresh. If it is still there, the database works.
					Codex copies this pattern for your own features.
				</p>
			</div>

			<form
				className="flex gap-2"
				onSubmit={(event) => {
					event.preventDefault();
					add.mutate({ body });
				}}
			>
				<label className="sr-only" htmlFor="note-body">
					Note
				</label>
				<input
					className="h-10 flex-1 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
					id="note-body"
					onChange={(event) => setBody(event.target.value)}
					placeholder="Write a note"
					value={body}
				/>
				<button
					className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50"
					disabled={add.isPending}
					type="submit"
				>
					Add
				</button>
			</form>

			{notes.isPending ? (
				<p className="text-sm text-muted-foreground">Loading…</p>
			) : notes.data?.length ? (
				<ul className="flex flex-col divide-y">
					{notes.data.map((note) => (
						<li
							className="flex items-center justify-between gap-4 py-2 text-sm"
							key={note.id}
						>
							<span className="break-words">{note.body}</span>
							<button
								aria-label={`Delete note: ${note.body}`}
								className="shrink-0 text-muted-foreground hover:text-destructive"
								onClick={() => remove.mutate({ id: note.id })}
								type="button"
							>
								Delete
							</button>
						</li>
					))}
				</ul>
			) : (
				<p className="text-sm text-muted-foreground">No notes yet.</p>
			)}
		</section>
	);
}
