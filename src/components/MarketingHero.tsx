export default function MarketingHero() {
  return (
    <section className="hero hero-landing">
      <div className="hero-nav">
        <div className="hero-brand">N7</div>
        <nav className="hero-menu">
          <a href="#">Solutions</a>
          <a href="#">Resources</a>
          <a href="#">About us</a>
        </nav>
        <button className="button-secondary hero-nav-cta" type="button">
          Request demo
        </button>
      </div>

      <div className="hero-body">
        <div className="hero-copy">
          <span className="eyebrow">The new way of banking</span>
          <h1>The new foundation of modern banking</h1>
          <p>
            We drive innovation and growth, provide seamless customer experience and operational excellence.
          </p>

          <div className="hero-actions">
            <button className="button-primary">Request demo</button>
            <button className="button-secondary">Contact us</button>
          </div>

          <div className="hero-feature-grid">
            <div className="hero-feature">
              <strong>Built for digital finance</strong>
              <span>Deliver secure products across desktop and mobile.</span>
            </div>
            <div className="hero-feature">
              <strong>Design-first banking</strong>
              <span>Experience crisp UI patterns tailor-made for users.</span>
            </div>
            <div className="hero-feature">
              <strong>Fast compliance flows</strong>
              <span>Streamline AML, KYC, and reporting without friction.</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-layer hero-visual-layer--bg" />
          <div className="hero-visual-frame">
            <div className="hero-visual-card hero-visual-card--with-photo">
              <div className="hero-visual-photo">
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80"
                  alt="Customer banking"
                />
              </div>
              <div className="hero-visual-card-top">
                <span>Welcome back</span>
                <div className="hero-visual-avatar" />
              </div>
              <strong>Financial control with fast access</strong>
              <div className="hero-visual-stat">
                <div>
                  <span>Balance</span>
                  <strong>$42,295.00 USD</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>Active</strong>
                </div>
              </div>
            </div>
            <div className="hero-floating-card">
              <span>Recent activity</span>
              <strong>+ $859</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>Trusted by</span>
        <div className="trust-list">
          <span className="trust-item">SHELLS</span>
          <span className="trust-item">SmartFinder</span>
          <span className="trust-item">Zoomer</span>
          <span className="trust-item">ArtVenue</span>
          <span className="trust-item">kontrastr</span>
          <span className="trust-item">WAVESMARATHON</span>
        </div>
      </div>

      <div className="hero-rail">
        <span>N7</span>
        <span>Say 👋 to the new way of banking</span>
        <span>CB7</span>
        <span>Say</span>
      </div>
    </section>
  )
}
