import { Icon } from './Icon.jsx'

export function Toast({ message }) {
  return (
    <div className="toast-message" role="status">
      <span className="toast-check">
        <Icon name="check" size={16} />
      </span>
      {message}
    </div>
  )
}
