/**
 * The long arrow the buttons use. A text "→" is short, sits on the font's
 * baseline and cannot have its tail lengthened; this one is a 24-unit shaft
 * with a small head, which is what gives the buttons their stretched look.
 *
 * Sized in em so it tracks the label it sits beside, and stroked with
 * currentColor so it inherits whatever the button's state has set.
 */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`arr h-[1.44em] w-[1.44em] shrink-0 self-center ${className}`}
    >
      <path d="M18 8L22 12L18 16" />
      <path d="M2 12H22" />
    </svg>
  );
}
