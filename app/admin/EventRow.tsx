"use client";

import { useState, useTransition } from "react";
import type { Event } from "@prisma/client";
import { updateEvent, deleteEvent } from "./actions";
import EventForm from "./EventForm";

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function EventRow({ event }: { event: Event }) {
  const [editing, setEditing] = useState(false);
  const [deleting, startDelete] = useTransition();

  if (editing) {
    return (
      <li className="border border-sky rounded-lg p-4 bg-white">
        <EventForm
          action={async (prev, data) => {
            const result = await updateEvent(prev, data);
            if (result.success) setEditing(false);
            return result;
          }}
          event={event}
          onCancel={() => setEditing(false)}
          submitLabel="Save changes"
        />
      </li>
    );
  }

  return (
    <li className="border border-stroke rounded-lg p-4 bg-white flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-sm font-semibold text-ink">{event.title}</span>
          <span className="text-xs text-sub">{formatDate(event.date)}</span>
        </div>
        <p className="text-sm text-copy line-clamp-2">{event.description}</p>
      </div>

      <div className="flex-shrink-0 flex items-center gap-2">
        <button
          onClick={() => setEditing(true)}
          className="text-xs font-medium text-sky hover:underline"
        >
          Edit
        </button>
        <span className="text-stroke select-none">·</span>
        <button
          onClick={() => startDelete(() => deleteEvent(event.id))}
          disabled={deleting}
          className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </li>
  );
}
