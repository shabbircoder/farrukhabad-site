import { useEffect, useState } from 'react'
import { Bar, Notice } from '../components/ui.jsx'
import { pollOptions } from '../data/content.js'
import { admin } from '../firebase/config.js'
import { saveSettings, watchSettings, watchStats } from '../firebase/poll.js'

export default function PollPanel() {
  const [stats, setStats] = useState({})
  const [settings, setSettings] = useState({ pollOpen: true, showResults: true })
  const [error, setError] = useState('')
  const total = stats.total ?? 0

  useEffect(() => {
    const fail = (e) => setError(e.message)
    const stopStats = watchStats(setStats, fail, admin.db)
    const stopSettings = watchSettings(setSettings, fail)
    return () => {
      stopStats()
      stopSettings()
    }
  }, [])

  const toggle = (key) => saveSettings({ ...settings, [key]: !settings[key] }).catch((e) => setError(e.message))

  function exportCsv() {
    const rows = [['Option', 'Responses'], ...pollOptions.map((o) => [o.en, stats[o.id] ?? 0]), ['Total', total]]
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = 'poll-results.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <section className="space-y-4 rounded-2xl bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Poll: {total.toLocaleString('en-IN')} responses</h2>
        <button type="button" onClick={exportCsv} className="min-h-11 rounded-lg border border-brand px-4 text-brand">Export CSV</button>
      </div>
      {[['pollOpen', 'Poll is open for voting'], ['showResults', 'Results visible to public']].map(([key, label]) => (
        <label key={key} className="flex min-h-11 items-center justify-between gap-3 rounded-lg bg-mist px-4">
          {label}
          <input type="checkbox" checked={settings[key]} onChange={() => toggle(key)} className="size-5 accent-brand" />
        </label>
      ))}
      <Notice tone="warn">Before any election, check ECI rules and switch both off during the silence period.</Notice>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="space-y-3">
        {pollOptions.map((o) => <Bar key={o.id} label={o.en} count={stats[o.id] ?? 0} total={total} />)}
      </div>
    </section>
  )
}
