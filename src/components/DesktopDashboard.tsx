const stats = [
  { label: 'Total Customers', value: '2,115', accent: 'accent-pink' },
  { label: 'In Progress', value: '940', accent: 'accent-yellow' },
  { label: 'KYC Complete', value: '105', accent: 'accent-teal' },
  { label: 'Pending AML', value: '3 days', accent: 'accent-blue' },
]

const rows = [
  { caseId: 225, branch: 'Branch 1', identified: '02-01-2022', transaction: '27-12-2021', mode: 70, amount: 70, type: 70, account: 70, status: 70 },
  { caseId: 180, branch: 'Branch 2', identified: '03-01-2022', transaction: '27-12-2021', mode: 160, amount: 160, type: 160, account: 160, status: 160 },
  { caseId: 205, branch: 'Branch 4', identified: '02-01-2022', transaction: '27-12-2021', mode: 65, amount: 65, type: 65, account: 65, status: 65 },
  { caseId: 190, branch: 'Branch 5', identified: '02-01-2022', transaction: '28-12-2021', mode: 152, amount: 152, type: 152, account: 152, status: 152 },
]

function renderNavIcon(index: number) {
  return (
    <span className="dashboard-icon">{index + 1}</span>
  )
}

export default function DesktopDashboard() {
  return (
    <div className="desktop-dashboard card">
      <aside className="dashboard-side-nav">
        <div className="dashboard-brand">N7</div>
        <div className="dashboard-nav-list">
          {Array.from({ length: 6 }).map((_, index) => (
            <button key={index} type="button" className={index === 0 ? 'dashboard-nav-item active' : 'dashboard-nav-item'}>
              {renderNavIcon(index)}
            </button>
          ))}
        </div>
      </aside>

      <div className="dashboard-main">
        <div className="dashboard-header-row">
          <div>
            <span className="eyebrow">CKYC Dashboard</span>
            <h3>Customer onboarding insights</h3>
          </div>

          <div className="dashboard-header-actions">
            <div className="dashboard-search">
              <span>🔍</span>
              <input type="search" placeholder="Search menu" aria-label="Search menu" />
            </div>
            <button type="button" className="button-secondary">EN</button>
            <button type="button" className="button-secondary">🔔</button>
            <div className="profile-avatar small">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80" alt="User avatar" />
            </div>
          </div>
        </div>

        <div className="dashboard-summary-grid">
          {stats.map((item) => (
            <div key={item.label} className={`dashboard-stat-card ${item.accent}`}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

        <div className="dashboard-metrics-row">
          <div className="dashboard-card dashboard-chart-card">
            <div className="dashboard-card-head">
              <strong>Suspicious Transactions as on 10-01-2022</strong>
            </div>
            <div className="donut-chart">
              <div className="donut-ring" />
              <div className="donut-label">
                <strong>450</strong>
                <span>STR</span>
              </div>
            </div>
            <div className="donut-legend">
              <div><span className="legend-swatch teal" /> Reason 1</div>
              <div><span className="legend-swatch pink" /> Reason 2</div>
              <div><span className="legend-swatch yellow" /> Reason 3</div>
            </div>
          </div>

          <div className="dashboard-card dashboard-chart-card">
            <div className="dashboard-card-head">
              <strong>STR Summary</strong>
              <button type="button" className="button-secondary">Date range</button>
            </div>
            <div className="bar-chart-vertical">
              <div className="bar-group">
                <div className="bar-item"><strong>320</strong><div className="bar-fill" style={{ height: '76%' }} /></div>
                <div className="bar-item"><strong>198</strong><div className="bar-fill secondary" style={{ height: '50%' }} /></div>
              </div>
              <div className="bar-label-row">
                <span>5 Nov</span><span>6 Nov</span><span>7 Nov</span><span>8 Nov</span><span>9 Nov</span>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-table-card">
          <div className="dashboard-card-head">
            <strong>AML Report</strong>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>AML Case ID</th>
                  <th>Branch ID</th>
                  <th>Identified Date</th>
                  <th>Date of Transaction</th>
                  <th>Mode of Transaction</th>
                  <th>Amount of Transactions</th>
                  <th>Type of Transaction</th>
                  <th>Account Number</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.caseId}>
                    <td>{row.caseId}</td>
                    <td>{row.branch}</td>
                    <td>{row.identified}</td>
                    <td>{row.transaction}</td>
                    <td>{row.mode}</td>
                    <td>{row.amount}</td>
                    <td>{row.type}</td>
                    <td>{row.account}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
