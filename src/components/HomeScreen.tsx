import MobileTabBar from './MobileTabBar'

const filters = ['This Day', 'This Week', 'This Month', '6 Month']

const recentTransactions = [
  { title: 'Dropbox Plan', subtitle: 'Subscription', amount: '-$144.00', type: 'expense' },
  { title: 'Spotify Subscr.', subtitle: 'Subscription', amount: '-$24.00', type: 'expense' },
  { title: 'Youtube Ads.', subtitle: 'Income', amount: '+$32.00', type: 'income' },
  { title: 'Freelance Work', subtitle: 'Income', amount: '+$421.00', type: 'income' },
]

export default function HomeScreen() {
  return (
    <div className="mobile-screen">
      <div className="mobile-status-bar">
        <span>9:41</span>
        <div className="mobile-status-icons">⏱️</div>
      </div>

      <div className="mobile-screen-body">
        <div className="home-top-row">
          <div>
            <span className="text-muted">Welcome Back,</span>
            <h2>Barly Vallendito</h2>
          </div>
          <div className="home-top-actions">
            <button type="button" className="icon-button">🔔</button>
            <img
              className="profile-avatar small"
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
              alt="Profile"
            />
          </div>
        </div>

        <div className="balance-card">
          <div>
            <span className="text-muted">Balance</span>
            <h2>$42,295.00 USD</h2>
          </div>
          <button className="button-secondary">View</button>
        </div>

        <div className="transactions-panel">
          <div className="transactions-heading">
            <h3>Recent Transactions</h3>
            <button type="button" className="text-button">See all</button>
          </div>

          <div className="chip-group">
            {filters.map((filter, index) => (
              <button key={filter} type="button" className={`chip ${index === 1 ? 'active' : ''}`}>
                {filter}
              </button>
            ))}
          </div>

          <div className="transaction-list">
            {recentTransactions.map((transaction) => (
              <div key={transaction.title} className="transaction-item">
                <div className="transaction-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v18" />
                    <path d="M5 12h14" />
                  </svg>
                </div>
                <div className="transaction-meta">
                  <strong>{transaction.title}</strong>
                  <span>{transaction.subtitle}</span>
                </div>
                <div className={`transaction-amount ${transaction.type === 'income' ? 'income' : 'expense'}`}>
                  {transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MobileTabBar active="home" />
    </div>
  )
}
