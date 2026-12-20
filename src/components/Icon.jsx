/** A small inline set. Only the icons the site uses, so no icon package is needed. */
const paths = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  external: <path d="M8 6h10v10M18 6 6 18" />,
  back: <path d="M19 12H5m6-6-6 6 6 6" />,
  download: <path d="M12 4v11m-5-4 5 5 5-5M5 20h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
}

export function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  )
}
