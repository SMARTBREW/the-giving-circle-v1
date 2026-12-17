/** Small brand marks for X and Instagram social chips. */
export default function SocialGlyph({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  if (label === "X") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
        <path d="M13.68 10.66 20.3 3h-1.57l-5.75 6.65L8.4 3H3.5l6.95 10.12L3.5 21h1.57l6.07-7.02L15.6 21h4.9l-6.82-10.34ZM11.94 13.06l-.7-.99L5.64 4.17h2.4l4.5 6.4.7 1-5.9 6.82h-2.4l6.99-8.33Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="2.75"
        y="2.75"
        width="18.5"
        height="18.5"
        rx="5.25"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
    </svg>
  );
}
