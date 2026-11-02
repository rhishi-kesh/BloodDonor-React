import { Icon } from './Icon.jsx';

export function EmptyState({ icon, title, text, action, onAction }) {
  return <div className="empty-state"><span className="empty-icon"><Icon name={icon} size={24} /></span><h3>{title}</h3><p>{text}</p>{action && <button type="button" className="button button-outline" onClick={onAction}>{action} <Icon name="arrow" size={16} /></button>}</div>
}
