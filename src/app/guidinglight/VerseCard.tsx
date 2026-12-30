"use client";

import { useId, useState } from "react";

/** The app's verse card. Reflect opens a writing space; the text never leaves the field. */
export function VerseCard() {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="gl-verse">
      <p className="gl-verse-text">
        &ldquo;Create in me a clean heart, O God, and renew a right spirit within me.&rdquo;
      </p>
      <div className="gl-verse-cite">
        <span>Psalm 51:10 · BSB</span>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Reflect →"}
        </button>
      </div>
      <div id={id} className="gl-reflect" hidden={!open}>
        {open && (
          <>
            <textarea
              autoFocus
              rows={4}
              autoComplete="off"
              aria-label="Your reflection"
              aria-describedby={`${id}-note`}
              placeholder="What does this bring up for you?"
            />
            <p id={`${id}-note`}>Just to try it here. This page doesn&rsquo;t save or send what you write.</p>
          </>
        )}
      </div>
    </div>
  );
}
