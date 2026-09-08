import { useState } from 'react'
import './App.css'

function AdminPanel() {
  return <div className="panel">Admin Panel (placeholder)</div>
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