// ZJ monogram: the Z and J share one top bar, the red dot is the signature.
// Letters use currentColor (set the colour with text-* classes),
// the dot uses the theme's secondary colour.
export const Logo = ({ className = "" }) => (
  <svg
    viewBox="174 320 732 440"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M174 320H750V610A150 150 0 0 1 600 760H514V663H600A54 54 0 0 0 654 609V415H514L307 663H454V760H174V663L382 415H174Z"
    />
    <circle cx="858" cy="712" r="48" className="fill-secondary" />
  </svg>
)
