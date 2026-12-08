import { useEffect, useState } from 'react'
import { Notice } from '../components/ui.jsx'
import { logoutAdmin, watchAdmin } from '../firebase/auth.js'
import { isConfigured } from '../firebase/config.js'
import Dashboard from './Dashboard.jsx'
import Login from './Login.jsx'

export default function AdminPage() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    if (isConfigured) return watchAdmin(setSession)
  }, [])

  if (!isConfigured) return <div className="p-8"><Notice tone="warn">Firebase is not configured. Fill the .env file first.</Notice></div>
  if (!session) return <p className="p-8">Loading…</p>
  if (!session.user) return <Login />
  if (!session.allowed) {
    return (
      <div className="mx-auto max-w-md space-y-4 p-8">
        <Notice tone="error">This account is not an admin.</Notice>
        <p className="break-all text-sm">UID: {session.user.uid}</p>
        <button type="button" onClick={logoutAdmin} className="min-h-11 rounded-lg border px-4">Sign out</button>
      </div>
    )
  }
  return <Dashboard />
}
