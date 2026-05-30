import MarketingHero from './components/MarketingHero'
import DesktopDashboard from './components/DesktopDashboard'
import MobileShowcase from './components/MobileShowcase'

const solutionCards = [
  {
    title: 'Core Banking CB7',
    description: 'CB7 helps your financial institution improve the client experience, automate operations, and ensure compliance.',
  },
  {
    title: 'Digital Banking N7',
    description: 'Deliver full front-end customer journeys with human-centered banking operations and modern mobile UX.',
  },
  {
    title: 'Open Banking',
    description: 'Enable account aggregation, KYC, payments, and predictive budgeting with secure API connectivity.',
  },
  {
    title: 'Loan Origination System',
    description: 'Automate lending workflows, document review, and approval tracking for faster decision-making.',
  },
]

const newsCards = [
  {
    title: 'Digital transformation in finance',
    description: 'Explore how modern banking products are reshaping customer journeys with less friction.',
  },
  {
    title: 'How automation reduces costs',
    description: 'Drive down manual review time with integrated AML and transaction analytics dashboards.',
  },
  {
    title: 'Product updates, market-ready',
    description: 'Stay aligned with the latest fintech innovations and secure user experiences for banking apps.',
  },
]

const caseStudies = [
  {
    title: 'How we help brand reach out to more people',
    description: 'Digital banking transformation that increases engagement and trust for customers.',
  },
  {
    title: 'Core banking built for scale',
    description: 'Seamless onboarding, reporting, and mobile experiences that support enterprises.',
  },
]

function App() {
  return (
    <div className="page-shell">
      <MarketingHero />

      <section className="section section-solution">
        <div className="section-grid">
          <div className="section-copy">
            <span className="eyebrow">All of our solutions are tailor-made to your needs</span>
            <h2>Modern banking products that scale with your business.</h2>
            <p>
              Quality design and secure operations combine to deliver fast onboarding, powerful analytics,
              and delightful mobile banking experiences.
            </p>
          </div>

          <div className="feature-grid">
            {solutionCards.map((item) => (
              <div className="feature-panel solution-card" key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <button type="button" className="text-button">Learn more</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-split section-split--phone">
        <div className="section-copy">
          <span className="eyebrow">A complete cloud-based core banking.</span>
          <h2>Run an intelligent financial platform for every team.</h2>
          <p>
            Secure core operations, AML monitoring, and real-time reports are built into a modern,
            enterprise-grade banking hub.
          </p>
          <div className="hero-actions">
            <button className="button-primary">Request demo</button>
            <button className="button-secondary">Learn more</button>
          </div>
        </div>
        <div className="dashboard-panel">
          <div className="android-phone-shell">
            <div className="android-phone-top" />
            <DesktopDashboard />
          </div>
        </div>
      </section>

      <section className="section section-cta-block section-cta-block--dark">
        <div className="section-cta-card">
          <span className="eyebrow">Take the full advantage of going paper-less now.</span>
          <h2>Transform manual review into a fluid digital workflow.</h2>
          <p>
            Enable instant processing with real-time audit trails, contextual dashboards, and secure document flows.
          </p>
          <div className="hero-actions">
            <button className="button-secondary">Explore product</button>
            <button className="button-primary">Request demo</button>
          </div>
        </div>
      </section>

      <MobileShowcase />

      <section className="section section-news">
        <div className="section-grid section-grid--reverse">
          <div className="section-copy">
            <span className="eyebrow">Get yourself up-to-speed on all things happening in fintech</span>
            <h2>Insights for banking and compliance teams.</h2>
            <button type="button" className="button-secondary">Insights</button>
          </div>
          <div className="cards-grid news-grid">
            {newsCards.map((item) => (
              <div className="feature-panel news-card" key={item.title}>
                <span className="eyebrow">Getting started</span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <button type="button" className="text-button">Read more</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-case-studies">
        <div className="section-copy center-copy">
          <span className="eyebrow">Our Case Studies</span>
          <h2>We help brands reach out to more people.</h2>
        </div>
        <div className="case-study-layout">
          <div className="case-card case-card--featured">
            <div className="case-pattern" />
            <div>
              <strong>How we help brand reach out to more people</strong>
              <p>Digital banking transformation that increases engagement and trust for customers.</p>
            </div>
          </div>
          <div className="case-card case-card--stacked">
            <div className="case-card-inner">
              <strong>Core banking built for scale</strong>
              <p>Seamless onboarding, reporting, and mobile experiences that support enterprises.</p>
            </div>
            <div className="case-card-inner">
              <strong>Customer journeys simplified</strong>
              <p>Faster approvals, better analytics, and reliable digital-first interactions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-footer-cta">
        <div className="footer-cta-card">
          <span className="eyebrow">Take the full advantage of going paper-less now.</span>
          <div className="footer-cta-actions">
            <button className="button-secondary">Contact sales</button>
            <button className="button-primary">Request demo</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">N7</div>
        <div className="footer-links footer-columns">
          <div>
            <strong>Solutions</strong>
            <a href="#">Core Banking CB7</a>
            <a href="#">Digital Banking N7</a>
            <a href="#">Open Banking</a>
            <a href="#">Loan Origination System</a>
          </div>
          <div>
            <strong>N7 Banking</strong>
            <a href="#">About Us</a>
            <a href="#">Solutions</a>
            <a href="#">Contact</a>
            <a href="#">Insights</a>
          </div>
          <div>
            <strong>Our socials</strong>
            <a href="#">LinkedIn</a>
            <a href="#">X</a>
          </div>
        </div>
        <div className="footer-copy">Trusted banking UI crafted for modern finance.</div>
      </footer>
    </div>
  )
}

export default App
