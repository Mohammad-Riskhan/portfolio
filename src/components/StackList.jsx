export function StackList({ items, label = 'Technologies' }) {
  return (
    <ul aria-label={label} className="stack">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}
