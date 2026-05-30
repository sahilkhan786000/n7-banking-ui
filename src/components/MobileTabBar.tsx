interface MobileTabBarProps {
  active: 'home' | 'analytics' | 'card' | 'profile'
}

const tabItems = [
  { id: 'home', label: 'Home', icon: 'M3 12L12 3l9 9' },
  { id: 'analytics', label: 'Insights', icon: 'M4 14h4v6H4zm6-8h4v14h-4zm6 4h4v10h-4z' },
  { id: 'card', label: 'Card', icon: 'M3 7h18v4H3zm0 6h18v4H3z' },
  { id: 'profile', label: 'Profile', icon: 'M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-5.33 0-8 2.67-8 5v3h16v-3c0-2.33-2.67-5-8-5z' },
]

export default function MobileTabBar({ active }: MobileTabBarProps) {
  return (
    <div className="mobile-tab-bar">
      {tabItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`mobile-tab-item ${active === item.id ? 'active' : ''}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={item.icon} />
          </svg>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  )
}
