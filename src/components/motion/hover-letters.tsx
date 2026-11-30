/**
 * HoverLetters — per-character hover for a display name.
 *
 * Haider's word (30 Nov 2026), from the Agentware wordmark: the
 * character under the cursor tilts a little, changes colour, and
 * lifts up. Each letter is its own inline-block span, so the hover
 * is pure CSS — no JavaScript, no layout shift for the rest of the
 * name. Used on the hero name and the footer wordmark.
 *
 * The effect, per letter: rotate -6deg (a slight lean, like the
 * Agentware "g"), translate up 8px, colour to lime (the site's
 * highlight). The other letters stay put.
 *
 * Accessibility: the visual letters are aria-hidden; the full text
 * is in an sr-only span, so a screen reader hears "Haider Zaman",
 * not twelve separate letters. (The footer wordmark's parent is
 * already aria-hidden — it is decorative — so the sr-only text
 * there is inert, which is fine.)
 */
export function HoverLetters({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {word.split("").map((ch, ci) => (
              <span
                key={ci}
                className="inline-block transition-all duration-200 ease-out hover:-translate-y-2 hover:-rotate-6 hover:text-lime"
              >
                {ch}
              </span>
            ))}
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
