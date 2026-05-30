import MobileTabBar from './MobileTabBar'

const accountMenu = [
  { title: 'Profile setting', subtitle: 'Edit your personal details', icon: 'user' },
  { title: 'Setting', subtitle: 'Privacy and preferences', icon: 'settings' },
  { title: 'Support', subtitle: 'Get help and feedback', icon: 'support' },
  { title: 'Sign out', subtitle: 'Securely log out', icon: 'logout' },
]

function renderIcon(type: string) {
  switch (type) {
    case 'user':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5z" />
          <path d="M4 21v-1a7 7 0 0 1 14 0v1" />
        </svg>
      )
    case 'settings':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 8.6 15a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 8.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 15 8.6a1.65 1.65 0 0 0 1.82.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9" />
        </svg>
      )
    case 'support':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8a6 6 0 1 0-12 0v3a2 2 0 0 0 2 2h1v3h6v-3h1a2 2 0 0 0 2-2V8z" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      )
    case 'logout':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      )
    default:
      return null
  }
}

export default function ProfileScreen() {
  return (
    <div className="mobile-screen">
      <div className="mobile-status-bar">
        <span>9:41</span>
        <div className="mobile-status-icons">📶</div>
      </div>

      <div className="mobile-screen-body">
        <div className="profile-card large-profile-card">
          <div className="profile-avatar">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80"
              alt="Profile"
            />
          </div>
          <strong>Toni Kross</strong>
          <span>tonikross@gmai.com</span>
        </div>

        <div className="list-menu">
          {accountMenu.map((item) => (
            <div key={item.title} className="menu-item">
              <div className="menu-icon">{renderIcon(item.icon)}</div>
              <div className="menu-content">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
              <div className="menu-arrow">›</div>
            </div>
          ))}
        </div>
      </div>

      <MobileTabBar active="profile" />
    </div>
  )
}
