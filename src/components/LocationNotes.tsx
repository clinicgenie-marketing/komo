/* The Phase 1 field guide's short sections (18 December 2026) on the
   location pages: a row of notes. Words: src/content/locationsPage.ts and
   src/content/outletPages.ts. */
import { Arrow } from "@/components/Arrow";
import type { LocationNote } from "@/content/locationsPage";
import { linkProps } from "@/content/routes";

/** A row of short sections (the field guide's), side by side on wide
    screens, one under another on phones, in order. Each is a heading, its
    paragraph and, at its end, its link. Used by /locations/
    (src/pages/Locations.tsx) and the outlet pages (src/pages/OutletPage.tsx);
    styles in src/styles/locations-page.css, which all three import. */
export function LocationNotes({ id, notes }: { id: string; notes: LocationNote[] }) {
  return (
    <div className="loc-notes" id={id} data-count={notes.length}>
      {notes.map((note) => (
        <section
          className="loc-note"
          key={note.id}
          id={note.id}
          aria-labelledby={`${note.id}-heading`}
        >
          <h2 className="loc-card-name" id={`${note.id}-heading`}>
            {note.heading}
          </h2>
          {note.address ? <p className="loc-note-address">{note.address}</p> : null}
          <p className="loc-lead">{note.text}</p>
          {note.link ? (
            <a
              className="session-detail-link"
              {...(note.link.external
                ? { href: note.link.href, target: "_blank", rel: "noreferrer" }
                : linkProps(note.link.href))}
            >
              {note.link.label} <Arrow />
            </a>
          ) : null}
        </section>
      ))}
    </div>
  );
}
