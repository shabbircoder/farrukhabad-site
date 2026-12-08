import { useState } from 'react'
import { Notice } from '../components/ui.jsx'
import { loginAdmin } from '../firebase/auth.js'

export default function Login() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      await loginAdmin(form.get('email'), form.get('password'))
    } catch {
      setError('Wrong email or password.')
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist p-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-7 shadow-lg">
        <h1 className="text-2xl font-extrabold">Admin Login</h1>
        <label className="block text-sm font-semibold">Email<input name="email" type="email" required autoComplete="username" className="mt-1 min-h-11 w-full rounded-lg border border-line px-3" /></label>
        <label className="block text-sm font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className="mt-1 min-h-11 w-full rounded-lg border border-line px-3" /></label>
        {error && <Notice tone="error">{error}</Notice>}
        <button disabled={busy} className="min-h-12 w-full rounded-xl bg-navy font-bold text-white disabled:opacity-50">{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="#home" className="block text-center text-sm text-brand">← Website</a>
      </form>
    </div>
  )
}
