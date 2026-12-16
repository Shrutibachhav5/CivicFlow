
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">C</span>
          CivicFlow
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Log In</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="tagline">
            SMART ISSUE MANAGEMENT PLATFORM
          </span>

          <h1>
            Report Issues.<br />
            Track Progress.<br />
            <span>Build Better Communities.</span>
          </h1>

          <p>
            A smarter way to report infrastructure problems,
            connect with responsible teams, and track every
            issue until it is resolved.
          </p>

          <div className="hero-actions">
            <button className="primary-btn">
              Report an Issue →
            </button>
            <button className="secondary-btn">
              Explore Platform
            </button>
          </div>

          <div className="trust-info">
            <span>✓ Transparent tracking</span>
            <span>✓ Accountable resolution</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard-card">
            <div className="dashboard-header">
              <div>
                <small>OVERVIEW</small>
                <h3>Issue Dashboard</h3>
              </div>
              <span className="live-badge">● Live</span>
            </div>

            <div className="stats">
              <div className="stat-box">
                <small>Total Issues</small>
                <h2>248</h2>
              </div>
              <div className="stat-box">
                <small>Resolved</small>
                <h2>186</h2>
              </div>
              <div className="stat-box">
                <small>Pending</small>
                <h2>62</h2>
              </div>
            </div>

            <div className="issue-list">
              <h4>Recent Reports</h4>

              <div className="issue">
                <span className="issue-icon">💡</span>
                <div>
                  <strong>Street Light Failure</strong>
                  <small>Campus Road · 10 min ago</small>
                </div>
                <span className="status progress">In Progress</span>
              </div>

              <div className="issue">
                <span className="issue-icon">💧</span>
                <div>
                  <strong>Water Leakage</strong>
                  <small>Building A · 25 min ago</small>
                </div>
                <span className="status pending">Pending</span>
              </div>

              <div className="issue">
                <span className="issue-icon">🛣️</span>
                <div>
                  <strong>Damaged Road</strong>
                  <small>Main Entrance · 1 hour ago</small>
                </div>
                <span className="status resolved">Resolved</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="features" id="features">
        <div className="section-heading">
          <span>WHY CIVICFLOW?</span>
          <h2>From reporting to resolution</h2>
          <p>Every issue matters. Every update counts.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>01. Easy Reporting</h3>
            <p>Report problems with photos, descriptions and location details.</p>
          </div>

          <div className="feature-card">
            <h3>02. Real-time Tracking</h3>
            <p>Follow your complaint from submission to final resolution.</p>
          </div>

          <div className="feature-card">
            <h3>03. Accountable Teams</h3>
            <p>Administrators assign issues and workers provide progress updates.</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <strong>CivicFlow</strong>
        <p>Making communities more responsive, one issue at a time.</p>
        <small>© 2026 CivicFlow. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
