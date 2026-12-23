/**
 * A trial's name in its two lines (broken in the markup, as the cards set
 * it on wider screens). Phones drop the break (orchard-trials.css), so a
 * space joins the lines, after Latin words only: Chinese takes none.
 */
export function TrialName({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines[0]}
      {/[A-Za-z0-9]$/.test(lines[0] ?? "") ? " " : null}
      <br />
      {lines[1]}
    </>
  );
}
