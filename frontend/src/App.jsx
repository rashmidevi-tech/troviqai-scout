import { useState } from 'react'
import './App.css'

function AdminPanel() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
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

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    setSubmitted(false)

    if (Object.keys(newErrors).length === 0) {
      // No API call yet — just demonstrate successful local submission.
      setSubmitted(true)
      setName('')
      setEmail('')
    }
  }

  return (
    <div className="panel">
      <h2>Admin Panel</h2>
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

        {submitted && <p className="success">User added (locally only — no email sent).</p>}
      </form>
    </div>
  )
}

function WorkspacePanel() {
  return <div className="panel">Workspace Panel (placeholder)</div>
}

function App() {
  const [role, setRole] = useState('User')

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

      <div className="panels">
        {role === 'Admin' && <AdminPanel />}
        <WorkspacePanel />
      </div>
    </div>
  )
}

export default App