"use client";

import { useActionState } from "react";
import { addCardAction } from "./actions";

type SideProps = { side: "front" | "back"; label: string; value: string; error?: string };

function SideField({ side, label, value, error }: SideProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={side} className="block text-sm font-medium">
        {label}
      </label>
      <textarea
        id={side}
        name={side}
        rows={2}
        defaultValue={value}
        aria-invalid={error !== undefined}
        aria-describedby={`${side}-error`}
        className="w-full rounded-md border border-stone-400 bg-white px-3 py-2"
      />
      <p id={`${side}-error`} role="alert" className="text-sm text-red-700">
        {error}
      </p>
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction, {
    errors: {},
    front: "",
    back: "",
  });

  return (
    <form action={formAction} className="space-y-2">
      {/* Not addCardAction.bind(): that hangs when the form is sent without JavaScript. */}
      <input type="hidden" name="deckId" value={deckId} />
      <SideField side="front" label="Front" value={state.front} error={state.errors.front} />
      <SideField side="back" label="Back" value={state.back} error={state.errors.back} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-teal-800 px-4 py-2 font-medium text-white hover:bg-teal-900 disabled:opacity-60"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p role="alert" className="text-sm text-red-700">
        {state.errors.form}
      </p>
    </form>
  );
}
