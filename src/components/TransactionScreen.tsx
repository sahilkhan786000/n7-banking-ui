import MobileTabBar from './MobileTabBar'

interface TransactionScreenProps {
  isCardView?: boolean
}

const bars = [72, 90, 100, 65, 82, 48]
const chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
const summary = [
  { label: 'Income', value: '$453.00' },
  { label: 'Spend', value: '$453.00' },
]

const transactions = [
  { title: 'Utilities Payment', subtitle: '12 Jun 2022', amount: '-$132', type: 'expense' },
  { title: 'Salary Received', subtitle: '10 Jun 2022', amount: '+$2,180', type: 'income' },
  { title: 'Store refund', subtitle: '09 Jun 2022', amount: '+$52', type: 'income' },
  { title: 'Online purchase', subtitle: '08 Jun 2022', amount: '-$89', type: 'expense' },
]

export default function TransactionScreen({ isCardView }: TransactionScreenProps) {
  return (
    <div className="mobile-screen">
      <div className="mobile-status-bar">
        <span>9:41</span>
        <div className="mobile-status-icons">📶</div>
      </div>

      <div className="mobile-screen-body">
        <div className="card card-soft">
          <div className="card-headline">
            <div>
              <span className="text-muted">March 2022</span>
              <h2>$8,295.00 USD</h2>
            </div>
            <button className="button-secondary" type="button">
              Month
            </button>
          </div>

          <div className="chart-card">
            <div className="bar-chart">
              {bars.map((height, index) => (
                <div key={chartLabels[index]} className="bar">
                  <div className="bar-fill" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
            <div className="bar-label-row">
              {chartLabels.map((label) => (
                <span key={label} className="bar-label">{label}</span>
              ))}
            </div>

            <div className="summary-row">
              {summary.map((item) => (
                <div key={item.label} className="summary-item">
                  <div className="summary-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 12h12" />
                      <path d="M12 6v12" />
                    </svg>
                  </div>
                  <div className="summary-value">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {isCardView ? (
          <div className="card card-soft" style={{ marginTop: '18px' }}>
            <div className="card-headline">
              <div>
                <span className="text-muted">Your card</span>
                <h2>Visa Platinum</h2>
              </div>
              <button className="button-secondary" type="button">
                Manage
              </button>
            </div>
            <div className="card sub-card">
              <p className="text-muted" style={{ margin: 0 }}>Available balance</p>
              <h3 style={{ margin: '10px 0 0', fontSize: '1.9rem' }}>$12,480.00</h3>
            </div>
          </div>
        ) : (
          <div className="card card-soft" style={{ marginTop: '18px' }}>
            <div className="card-headline">
              <h2>Recent activity</h2>
              <button className="button-secondary" type="button">Filter</button>
            </div>

            <div className="transaction-list">
              {transactions.map((transaction) => (
                <div key={transaction.title} className="transaction-item">
                  <div className="transaction-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="7" />
                      <path d="M12 8v4l2 2" />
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
        )}
      </div>

      <MobileTabBar active="analytics" />
    </div>
  )
}
