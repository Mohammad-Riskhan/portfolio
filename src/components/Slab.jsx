/** One 3D block. Size comes from the CSS variables --w, --h and --d on a parent. */
export function Slab({ tone, name, detail }) {
  return (
    <div className="slab" data-tone={tone}>
      <span className="slab__face slab__top" />
      <span className="slab__face slab__right" />
      <span className="slab__face slab__left" />
      <span className="slab__face slab__front"><strong>{name}</strong>{detail}</span>
    </div>
  )
}
