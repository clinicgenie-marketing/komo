/** A location pin, drawn in the same fine stroke as Arrow. */
export function Pin() {
  return (
    <svg className="pin" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 18s-5.5-5.4-5.5-9.6a5.5 5.5 0 0 1 11 0C15.5 12.6 10 18 10 18Z" />
      <circle cx="10" cy="8.4" r="2" />
    </svg>
  );
}
