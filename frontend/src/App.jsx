import { useState } from 'react'
import './App.css'

function Card({ title, expanded, onClick, children }) {
  return (
    <div className={`card ${expanded ? 'card-expanded' : 'card-collapsed'}`}>
      <div className="card-header" onClick={onClick}>
        <h2>{title}</h2>
      </div>
      {expanded && <div className="card-body">{children}</div>}
    </div>
  )
}

function AdminPanel() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [apiError, setApiError] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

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

    if (Object.keys(newErrors).length > 0) {
      return
    }

    try {
      const response = await fetch('http://localhost:8000/api/admin/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <button type="submit">Send</button>

      {apiError && <p className="error">{apiError}</p>}

      {submitted && (
        <p className="success">Invitation email sent successfully.</p>
      )}
    </form>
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
      setApiError('Unable to reach the server. Please check that the backend is running.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="companyInput">Company name or URL</label>
        <input
          id="companyInput"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {error && <p className="error">{error}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        Generate Summary
      </button>

      {apiError && <p className="error">{apiError}</p>}

      {result && (
        <div className="success">
          <p>Company: {result.company} — {result.message}</p>

          <div className="overview-strip">
            <span>Services: {result.service_count}</span>
            <span>Buyer ICPs: {result.buyer_icp_count}</span>
          </div>

          {result.summary && result.summary.trim().length > 0 && (
            <div>
              <p><strong>AI-generated summary:</strong></p>
              <p>{result.summary}</p>
            </div>
          )}

          <p><strong>Crawled content preview:</strong></p>
          <pre className="crawled-content">{result.crawled_content}</pre>
        </div>
      )}
    </form>
  )
}

function App() {
  const [role, setRole] = useState(null)
  const [adminView, setAdminView] = useState(null)
  const [userWorkspaceExpanded, setUserWorkspaceExpanded] = useState(false)

  function toggleAdminView(view) {
    setAdminView((current) => (current === view ? null : view))
  }

  return (
    <div className="app">
      <h1>Role Selector</h1>

      <div className="role-selector">
        <label>
          <input
            type="radio"
            name="role"
            value="Admin"
            checked={role === 'Admin'}
            onChange={() => setRole('Admin')}
          />
          Admin
        </label>
        <label>
          <input
            type="radio"
            name="role"
            value="User"
            checked={role === 'User'}
            onChange={() => setRole('User')}
          />
          User
        </label>
      </div>

      {role === null && <p>Please select a role to continue.</p>}

      {role === 'User' && (
        <Card
          title="Workspace Panel"
          expanded={userWorkspaceExpanded}
          onClick={() => setUserWorkspaceExpanded((prev) => !prev)}
        >
          <WorkspacePanel key={role} />
        </Card>
      )}

      {role === 'Admin' && (
        <div className="panels">
          <Card
            title="Admin Panel"
            expanded={adminView === 'Admin'}
            onClick={() => toggleAdminView('Admin')}
          >
            <AdminPanel />
          </Card>
          <Card
            title="Workspace Panel"
            expanded={adminView === 'Workspace'}
            onClick={() => toggleAdminView('Workspace')}
          >
            <WorkspacePanel key={role} />
          </Card>
        </div>
      )}
    </div>
  )
}

export default App