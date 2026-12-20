export function Status({ project }) {
  const { label, tone } = project.status
  return (
    <span className="status" data-tone={tone}>
      {label}{project.stage && `: ${project.stage.toLowerCase()}`}
    </span>
  )
}
