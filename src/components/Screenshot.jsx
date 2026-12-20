export function Screenshot({ shot, sizes, eager = false }) {
  return (
    <img
      alt={shot.alt}
      className="screenshot"
      decoding="async"
      height="810"
      loading={eager ? 'eager' : 'lazy'}
      sizes={sizes}
      src={`/shots/${shot.file}-1440.webp`}
      srcSet={`/shots/${shot.file}-720.webp 720w, /shots/${shot.file}-1440.webp 1440w`}
      width="1440"
    />
  )
}
