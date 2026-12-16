"use client";

import { useId } from "react";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

/**
 * Off-screen decoy field. Automated form-fillers populate every input they
 * find; a person never sees this one, so any value in it marks the submission
 * as a bot. Positioned off-canvas rather than `display:none`, which some
 * scripts skip.
 *
 * The name in the page is always HONEYPOT_FIELD, whatever the form calls the
 * value in its own state, and the data attributes tell the common password
 * managers to leave it alone: an autofilled decoy turns a real customer away.
 */
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div aria-hidden className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
      <label htmlFor={id}>Leave this blank</label>
      <input
        id={id}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore
        data-lpignore="true"
        data-bwignore
        data-form-type="other"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
