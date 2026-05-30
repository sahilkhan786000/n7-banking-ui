import HomeScreen from './HomeScreen'
import TransactionScreen from './TransactionScreen'
import ProfileScreen from './ProfileScreen'

export default function MobileShowcase() {
  return (
    <section className="section section-mobile-showcase">
      <div className="section-intro">
        <span className="eyebrow">Digital banking out-of-the-box</span>
        <h2>Mobile screens that feel polished and effortless.</h2>
        <p>
          Showcase the key flows with real UI examples for account overview, transaction summaries,
          and profile controls.
        </p>
      </div>

      <div className="mobile-showcase-grid">
        <div className="phone-shell phone-shell--left">
          <HomeScreen />
        </div>
        <div className="phone-shell phone-shell--center phone-shell--large">
          <TransactionScreen />
        </div>
        <div className="phone-shell phone-shell--right">
          <ProfileScreen />
        </div>
      </div>

      <div className="mobile-showcase-callouts">
        <div className="callout-card">
          <strong>Live insights</strong>
          <span>Track balances, spending, and transactions with instant clarity.</span>
        </div>
        <div className="callout-card">
          <strong>Secure controls</strong>
          <span>Personalized profiles and approval workflows that protect users.</span>
        </div>
      </div>
    </section>
  )
}
