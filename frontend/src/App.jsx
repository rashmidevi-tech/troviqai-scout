
import { useState } from 'react'
import './App.css'

function Brand() {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-mark">✦</div>
        <div>
          <h2 className="brand-name">TroviqAI Scout</h2>
          <p className="brand-caption">Company Intelligence Platform</p>
        </div>
      </div>
      <div className="header-badge">✦ AI Powered Workspace</div>
    </header>
  )
}

function Card({ title, subtitle, expanded, onClick, children, icon }) {
  return (
    <section className={`card ${expanded ? 'card-expanded' : 'card-collapsed'}`}>
      <button
        type="button"
        className="card-header"
        onClick={onClick}
        aria-expanded={expanded}
      >
        <span className="card-title-group">
          <span className="card-icon">{icon}</span>
          <span>
            <span className="card-title">{title}</span>
            {subtitle && <span className="card-subtitle">{subtitle}</span>}
          </span>
        </span>
        <span className="card-arrow">{expanded ? '−' : '+'}</span>
      </button>
      {expanded && <div className="card-body">{children}</div>}
    </section>
  )
}

function AdminPanel() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [apiError, setApiError] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const namePattern = /^[A-Za-z\s]+$/
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  function validate() {
    const newErrors = {}

    if (name.trim().length === 0) {
      newErrors.name = 'Name is required.'
    } else if (name !== name.trim()) {
      newErrors.name = 'Name must not start or end with whitespace.'
    } else if (!namePattern.test(name)) {
      newErrors.name = 'Name should contain letters and spaces only.'
    }

    if (email.trim().length === 0) {
      newErrors.email = 'Email is required.'
    } else if (email !== email.trim()) {
      newErrors.email = 'Email must not start or end with whitespace.'
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)
    setSubmitted(false)
    setApiError('')

    if (Object.keys(newErrors).length > 0) return

    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:8000/api/admin/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      })

      const data = await response.json()

      if (!response.ok) {
        setApiError(
          data.detail ||
          'Something went wrong while sending the invitation. Please try again.'
        )
        return
      }

      setSubmitted(true)
      setName('')
      setEmail('')
    } catch (err) {
      setApiError(
        'Unable to reach the server. Please check that the backend is running.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <div className="form-intro">
        <h3>Invite a team member</h3>
        <p>Add a new user to your TroviqAI Scout workspace.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending invitation...' : '✉ Send invitation'}
        </button>

        {apiError && <p className="error">{apiError}</p>}

        {submitted && (
          <p className="success-message">
            ✓ Invitation email sent successfully.
          </p>
        )}
      </form>
    </div>
  )
}

function WorkspacePanel() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [apiError, setApiError] = useState('')
  const [result, setResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (input.trim().length === 0) {
      setError('Company name or URL is required.')
      setResult(null)
      setApiError('')
      return
    }

    setError('')
    setApiError('')
    setResult(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:8000/api/company/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company: input.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        setApiError(
          data.detail ||
          'Something went wrong while contacting the server. Please try again.'
        )
        return
      }

      setResult(data)
    } catch (err) {
      setApiError(
        'Unable to reach the server. Please check that the backend is running.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <div className="form-intro">
        <h3>Company research workspace</h3>
        <p>
          Discover company information, services and potential buyer profiles
          using AI-powered research.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="companyInput">Company name or website URL</label>
          <input
            id="companyInput"
            type="text"
            placeholder="e.g. https://www.example.com"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? '✦ Researching company...' : '✦ Generate AI Summary'}
        </button>

        {isSubmitting && (
          <p className="loading-message">
            Crawling website and generating company insights. This may take a
            little while...
          </p>
        )}

        {apiError && <p className="error">{apiError}</p>}
      </form>

      {result && (
        <div className="result-panel">
          <div className="result-heading">
            <span className="result-icon">✓</span>
            <div>
              <h3>Research completed successfully</h3>
              <p>{result.company}</p>
            </div>
          </div>

          <div className="overview-strip">
            <div className="metric-card">
              <span className="metric-icon">▣</span>
              <strong>{result.service_count}</strong>
              <span>Services identified</span>
            </div>

            <div className="metric-card">
              <span className="metric-icon">♙</span>
              <strong>{result.buyer_icp_count}</strong>
              <span>Buyer ICPs identified</span>
            </div>
          </div>

          {result.summary && result.summary.trim().length > 0 && (
            <div className="summary-section">
              <div className="summary-title">
                <span>✦</span>
                <h3>AI-generated company insights</h3>
              </div>
              <p>{result.summary}</p>
            </div>
          )}

          <details className="crawl-details">
            <summary>View crawled website content</summary>
            <pre className="crawled-content">{result.crawled_content}</pre>
          </details>
        </div>
      )}
    </div>
  )
}

function App() {
  const [role, setRole] = useState(null)
  const [adminView, setAdminView] = useState(null)
  const [userWorkspaceExpanded, setUserWorkspaceExpanded] = useState(false)

  function handleRoleChange(selectedRole) {
    setRole(selectedRole)
    setAdminView(null)
    setUserWorkspaceExpanded(false)
  }

  function toggleAdminView(view) {
    setAdminView((current) => (current === view ? null : view))
  }

  return (
    <main className="app">
      <Brand />

      <section className="hero">
        <div className="hero-eyebrow">✦ Intelligent company research</div>
        <h1>Discover companies.<br />Understand opportunities.</h1>
        <p>
          Transform company websites into meaningful business insights with
          Firecrawl and Google Gemini.
        </p>
      </section>

      <section className="section-heading">
        <h2>Welcome to your workspace</h2>
        <p>Select your role to access the available workspace features.</p>
      </section>

      <div className="role-selector">
        <label>
          <input
            type="radio"
            name="role"
            value="Admin"
            checked={role === 'Admin'}
            onChange={() => handleRoleChange('Admin')}
          />
          <span>Admin</span>
        </label>

        <label>
          <input
            type="radio"
            name="role"
            value="User"
            checked={role === 'User'}
            onChange={() => handleRoleChange('User')}
          />
          <span>User</span>
        </label>
      </div>

      {role === null && (
        <div className="empty-state">
          <div className="empty-state-icon">✦</div>
          <h3>Your company intelligence starts here</h3>
          <p>Select Admin or User above to continue.</p>
        </div>
      )}

      {role === 'Admin' && (
        <>
          <div className="section-heading">
            <h2>Admin dashboard</h2>
            <p>Manage workspace invitations and explore company intelligence.</p>
          </div>

          <div className="panels">
            <Card
              title="Team management"
              subtitle="Invite and manage workspace users"
              icon="♙"
              expanded={adminView === 'Admin'}
              onClick={() => toggleAdminView('Admin')}
            >
              <AdminPanel />
            </Card>

            <Card
              title="AI research workspace"
              subtitle="Generate company insights"
              icon="✦"
              expanded={adminView === 'Workspace'}
              onClick={() => toggleAdminView('Workspace')}
            >
              <WorkspacePanel />
            </Card>
          </div>
        </>
      )}

      {role === 'User' && (
        <>
          <div className="section-heading">
            <h2>Your research workspace</h2>
            <p>Explore companies and generate AI-powered business insights.</p>
          </div>

          <div className="single-panel">
            <Card
              title="AI research workspace"
              subtitle="Generate company insights"
              icon="✦"
              expanded={userWorkspaceExpanded}
              onClick={() => setUserWorkspaceExpanded((prev) => !prev)}
            >
              <WorkspacePanel />
            </Card>
          </div>
        </>
      )}

      <footer className="app-footer">
        <span>✦ TroviqAI Scout</span>
        <span>AI-powered company intelligence</span>
      </footer>
    </main>
  )
}

export default App
