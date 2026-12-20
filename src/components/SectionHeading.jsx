/** Every home page section starts the same way: a title and one line that says what is below. */
export function SectionHeading({ id, title, children }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  )
}
