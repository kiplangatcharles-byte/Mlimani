"use client";

import { useState, useTransition } from "react";
import type { Job } from "@prisma/client";
import { updateJob, deleteJob } from "./actions";
import JobForm from "./JobForm";

export default function JobRow({ job }: { job: Job }) {
  const [editing, setEditing] = useState(false);
  const [deleting, startDelete] = useTransition();

  if (editing) {
    return (
      <li className="border border-sky rounded-lg p-4 bg-white">
        <JobForm
          action={async (prev, data) => {
            const result = await updateJob(prev, data);
            if (result.success) setEditing(false);
            return result;
          }}
          job={job}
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
          <span className="text-sm font-semibold text-ink">{job.title}</span>
          <span className="inline-flex items-center rounded-full bg-sky-light px-2 py-0.5 text-xs text-ink">
            {job.employmentType}
          </span>
          <span className="text-xs text-sub">{job.location}</span>
          <span className="text-xs text-sub">{job.pay}</span>
          {job.registrationRequired && (
            <span className="inline-flex items-center rounded-full bg-gold/10 text-gold px-2 py-0.5 text-xs font-medium">
              Reg. required
            </span>
          )}
        </div>
        <p className="text-sm text-copy line-clamp-2">{job.description}</p>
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
          onClick={() => startDelete(() => deleteJob(job.id))}
          disabled={deleting}
          className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </li>
  );
}
