interface BottomNavProps {
  activeTab: string
  onChange: (value: string) => void
}

const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'analytics', label: 'Insights', icon: 'bar' },
  { id: 'card', label: 'Card', icon: 'card' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

function renderIcon(type: string) {
  switch (type) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 11L12 3l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V11z" />
        </svg>
      )
    case 'bar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="10" width="4" height="10" rx="1" />
          <rect x="10" y="6" width="4" height="14" rx="1" />
          <rect x="16" y="14" width="4" height="6" rx="1" />
        </svg>
      )
    case 'card':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18" />
        </svg>
      )
    case 'user':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5z" />
          <path d="M4 21v-1a7 7 0 0 1 14 0v1" />
        </svg>
      )
    default:
      return null
  }
}

export default function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <div className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => onChange(item.id)}
          type="button"
        >
          <span className="nav-icon">{renderIcon(item.icon)}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  )
}
