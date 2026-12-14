"use client";

import { useActionState } from "react";
import { createDeckAction } from "./actions";

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, { error: null, name: "" });

  return (
    <form action={formAction} className="space-y-2">
      <label htmlFor="name" className="block text-sm font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          defaultValue={state.name}
          aria-invalid={state.error !== null}
          aria-describedby="name-error"
          className="min-w-0 flex-1 rounded-md border border-stone-400 bg-white px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-teal-800 px-4 py-2 font-medium text-white hover:bg-teal-900 disabled:opacity-60"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="name-error" role="alert" className="text-sm text-red-700">
        {state.error}
      </p>
    </form>
  );
}
