"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteGroup, saveGroup } from "../actions";

/** One topic or series to rename or delete, or a blank row to add one. */
export function GroupRow({
  kind,
  slug,
  label = "",
}: {
  kind: "categories" | "series";
  slug?: string;
  label?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(label);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function run(action: () => Promise<{ error?: string }>) {
    setBusy(true);
    setMessage("");
    try {
      const { error } = await action();
      setMessage(error ?? (slug ? "Saved" : "Added"));
      if (!error) {
        if (!slug) setValue("");
        router.refresh();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form
      className="group-row"
      onSubmit={(event) => {
        event.preventDefault();
        run(() => saveGroup(kind, slug ?? null, value));
      }}
    >
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label={slug ? `Rename ${label}` : "New name"}
        placeholder={slug ? undefined : "Add new"}
        required
      />
      <button className="link-button" disabled={busy}>
        {slug ? "Rename" : "Add"}
      </button>
      {slug && (
        <button
          type="button"
          className="link-button danger"
          disabled={busy}
          onClick={() => {
            if (window.confirm(`Delete "${label}"?`)) {
              run(() => deleteGroup(kind, slug));
            }
          }}
        >
          Delete
        </button>
      )}
      <p role="status">{message}</p>
    </form>
  );
}
