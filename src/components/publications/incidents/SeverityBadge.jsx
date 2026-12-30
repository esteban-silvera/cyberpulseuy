import { ArrowDown } from 'lucide-react'
import { severityLevels } from '../../../data/severityLevels'

function SeverityBadge({ level, onClick }) {

  const severity = severityLevels[level]
    ?? severityLevels.unassessed

  const Icon = severity.icon

  return (
    <button
      type="button"
      onClick={onClick}
      className="severity-badge"
      style={{
        '--severity-color': severity.color,
      }}
    >
      <Icon size={18} aria-hidden="true" />

      <span>
        Gravedad · {severity.name}
      </span>

      <ArrowDown size={16} aria-hidden="true" />

    </button>
  )
}

export default SeverityBadge