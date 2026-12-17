
import { useState } from 'react'
import './App.css'

const translations = {
  en: {
    features: 'Features',
    about: 'About',
    contact: 'Contact',
    login: 'Log In',
    getStarted: 'Get Started',
    tagline: 'SMART ISSUE MANAGEMENT PLATFORM',
    heading1: 'Report Issues.',
    heading2: 'Track Progress.',
    heading3: 'Build Better Communities.',
    intro: 'A smarter way to report infrastructure problems, connect with responsible teams, and track every issue until it is resolved.',
    report: 'Report an Issue',
    explore: 'Explore Platform',
    tracking: '✓ Transparent tracking',
    accountability: '✓ Accountable resolution',
    overview: 'OVERVIEW',
    dashboard: 'Issue Dashboard',
    total: 'Total Issues',
    resolved: 'Resolved',
    pending: 'Pending',
    recent: 'Recent Reports',
    inProgress: 'In Progress',
    campus: 'Campus Road · 10 min ago',
    building: 'Building A · 25 min ago',
    entrance: 'Main Entrance · 1 hour ago',
    why: 'WHY CIVICFLOW?',
    sectionTitle: 'From reporting to resolution',
    sectionIntro: 'Every issue matters. Every update counts.',
    feature1: '01. Easy Reporting',
    feature1Desc: 'Report problems with photos, descriptions and location details.',
    feature2: '02. Real-time Tracking',
    feature2Desc: 'Follow your complaint from submission to final resolution.',
    feature3: '03. Accountable Teams',
    feature3Desc: 'Administrators assign issues and workers provide progress updates.',
    footer: 'Making communities more responsive, one issue at a time.',
    copyright: '© 2026 CivicFlow. All rights reserved.'
  },

  mr: {
    features: 'वैशिष्ट्ये',
    about: 'आमच्याबद्दल',
    contact: 'संपर्क',
    login: 'लॉग इन',
    getStarted: 'सुरू करा',
    tagline: 'स्मार्ट नागरी समस्या व्यवस्थापन प्लॅटफॉर्म',
    heading1: 'समस्या नोंदवा.',
    heading2: 'प्रगतीचा मागोवा घ्या.',
    heading3: 'समुदाय अधिक चांगला बनवा.',
    intro: 'पायाभूत सुविधांशी संबंधित समस्या नोंदवा, जबाबदार विभागांशी संपर्क साधा आणि समस्येचे निराकरण होईपर्यंत प्रगतीचा मागोवा घ्या.',
    report: 'समस्या नोंदवा',
    explore: 'प्लॅटफॉर्म पहा',
    tracking: '✓ पारदर्शक मागोवा',
    accountability: '✓ जबाबदार निराकरण',
    overview: 'आढावा',
    dashboard: 'समस्या डॅशबोर्ड',
    total: 'एकूण समस्या',
    resolved: 'निराकरण झालेल्या',
    pending: 'प्रलंबित',
    recent: 'अलीकडील तक्रारी',
    inProgress: 'काम सुरू आहे',
    campus: 'कॅम्पस रोड · १० मिनिटांपूर्वी',
    building: 'इमारत A · २५ मिनिटांपूर्वी',
    entrance: 'मुख्य प्रवेशद्वार · १ तासापूर्वी',
    why: 'सिविकफ्लो का?',
    sectionTitle: 'तक्रारीपासून निराकरणापर्यंत',
    sectionIntro: 'प्रत्येक समस्या महत्त्वाची आहे. प्रत्येक अपडेट महत्त्वाचा आहे.',
    feature1: '०१. सोपी तक्रार नोंदणी',
    feature1Desc: 'फोटो, वर्णन आणि ठिकाणासह समस्या नोंदवा.',
    feature2: '०२. प्रगतीचा मागोवा',
    feature2Desc: 'तक्रार नोंदवल्यापासून निराकरण होईपर्यंत स्थिती पहा.',
    feature3: '०३. जबाबदार विभाग',
    feature3Desc: 'प्रशासक समस्या संबंधित विभागाला देतात आणि कर्मचारी अपडेट देतात.',
    footer: 'प्रत्येक समस्येच्या निराकरणातून समुदाय अधिक सक्षम बनवूया.',
    copyright: '© २०२६ सिविकफ्लो. सर्व हक्क राखीव.'
  },

  hi: {
    features: 'विशेषताएँ',
    about: 'हमारे बारे में',
    contact: 'संपर्क',
    login: 'लॉग इन',
    getStarted: 'शुरू करें',
    tagline: 'स्मार्ट नागरिक समस्या प्रबंधन प्लेटफॉर्म',
    heading1: 'समस्याएँ दर्ज करें।',
    heading2: 'प्रगति पर नज़र रखें।',
    heading3: 'समुदाय को बेहतर बनाएँ।',
    intro: 'बुनियादी सुविधाओं से जुड़ी समस्याएँ दर्ज करें, संबंधित विभागों से जुड़ें और समाधान होने तक हर शिकायत की प्रगति देखें।',
    report: 'समस्या दर्ज करें',
    explore: 'प्लेटफॉर्म देखें',
    tracking: '✓ पारदर्शी ट्रैकिंग',
    accountability: '✓ जवाबदेह समाधान',
    overview: 'अवलोकन',
    dashboard: 'समस्या डैशबोर्ड',
    total: 'कुल समस्याएँ',
    resolved: 'हल हुईं',
    pending: 'लंबित',
    recent: 'हाल की शिकायतें',
    inProgress: 'कार्य प्रगति पर',
    campus: 'कैंपस रोड · १० मिनट पहले',
    building: 'बिल्डिंग A · २५ मिनट पहले',
    entrance: 'मुख्य प्रवेश द्वार · १ घंटे पहले',
    why: 'सिविकफ्लो क्यों?',
    sectionTitle: 'शिकायत से समाधान तक',
    sectionIntro: 'हर समस्या महत्वपूर्ण है। हर अपडेट मायने रखता है।',
    feature1: '०१. आसान शिकायत दर्ज करना',
    feature1Desc: 'फोटो, विवरण और स्थान के साथ समस्याएँ दर्ज करें।',
    feature2: '०२. रियल-टाइम ट्रैकिंग',
    feature2Desc: 'शिकायत दर्ज होने से समाधान तक उसकी स्थिति देखें।',
    feature3: '०३. जवाबदेह टीमें',
    feature3Desc: 'प्रशासक शिकायतें संबंधित विभाग को सौंपते हैं और कर्मचारी अपडेट देते हैं।',
    footer: 'हर समस्या के समाधान से समुदाय को बेहतर बनाएँ।',
    copyright: '© २०२६ सिविकफ्लो. सर्वाधिकार सुरक्षित.'
  }
}

function App() {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('civicflow-language')
    return translations[savedLanguage] ? savedLanguage : 'en'
  })

  const t = translations[language]

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage)
    localStorage.setItem('civicflow-language', newLanguage)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">C</span>
          CivicFlow
        </div>

        <div className="nav-links">
          <a href="#features">{t.features}</a>
          <a href="#about">{t.about}</a>
          <a href="#contact">{t.contact}</a>
        </div>

        <div className="nav-actions">
          <select
            aria-label="Choose language"
            value={language}
            onChange={(event) => changeLanguage(event.target.value)}
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिन्दी</option>
          </select>

          <button className="login-btn">{t.login}</button>
          <button className="signup-btn">{t.getStarted}</button>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="tagline">{t.tagline}</span>

          <h1>
            {t.heading1}<br />
            {t.heading2}<br />
            <span>{t.heading3}</span>
          </h1>

          <p>{t.intro}</p>

          <div className="hero-actions">
            <button className="primary-btn">{t.report} →</button>
            <button className="secondary-btn">{t.explore}</button>
          </div>

          <div className="trust-info">
            <span>{t.tracking}</span>
            <span>{t.accountability}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard-card">
            <div className="dashboard-header">
              <div>
                <small>{t.overview}</small>
                <h3>{t.dashboard}</h3>
              </div>
              <span className="live-badge">● Live</span>
            </div>

            <div className="stats">
              <div className="stat-box">
                <small>{t.total}</small>
                <h2>248</h2>
              </div>
              <div className="stat-box">
                <small>{t.resolved}</small>
                <h2>186</h2>
              </div>
              <div className="stat-box">
                <small>{t.pending}</small>
                <h2>62</h2>
              </div>
            </div>

            <div className="issue-list">
              <h4>{t.recent}</h4>

              <div className="issue">
                <span className="issue-icon">💡</span>
                <div>
                  <strong>Street Light Failure</strong>
                  <small>{t.campus}</small>
                </div>
                <span className="status progress">{t.inProgress}</span>
              </div>

              <div className="issue">
                <span className="issue-icon">💧</span>
                <div>
                  <strong>Water Leakage</strong>
                  <small>{t.building}</small>
                </div>
                <span className="status pending">{t.pending}</span>
              </div>

              <div className="issue">
                <span className="issue-icon">🚧</span>
                <div>
                  <strong>Damaged Road</strong>
                  <small>{t.entrance}</small>
                </div>
                <span className="status resolved">{t.resolved}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="features" id="features">
        <div className="section-heading">
          <span>{t.why}</span>
          <h2>{t.sectionTitle}</h2>
          <p>{t.sectionIntro}</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>{t.feature1}</h3>
            <p>{t.feature1Desc}</p>
          </div>

          <div className="feature-card">
            <h3>{t.feature2}</h3>
            <p>{t.feature2Desc}</p>
          </div>

          <div className="feature-card">
            <h3>{t.feature3}</h3>
            <p>{t.feature3Desc}</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <strong>CivicFlow</strong>
        <p>{t.footer}</p>
        <small>{t.copyright}</small>
      </footer>
    </div>
  )
}

export default App
