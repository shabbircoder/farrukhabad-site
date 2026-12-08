import { useEffect, useState } from 'react'
import { isConfigured } from '../firebase/config.js'
import { castVote, getMyVote, watchSettings, watchStats } from '../firebase/poll.js'

export default function usePoll() {
  const [settings, setSettings] = useState({ pollOpen: true, showResults: true })
  const [stats, setStats] = useState(null)
  const [myVote, setMyVote] = useState(null)
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  useEffect(() => {
    if (!isConfigured) return
    getMyVote().then(setMyVote).catch(() => {})
    return watchSettings(setSettings, () => {})
  }, [])

  // Live listener: bars update by themselves when anyone votes.
  useEffect(() => {
    if (!isConfigured || !settings.showResults) return
    return watchStats(setStats, () => setStats(null))
  }, [settings.showResults])

  async function vote(choice) {
    setStatus('sending')
    try {
      await castVote(choice)
      setMyVote(choice)
      setStatus('done')
    } catch {
      const existing = await getMyVote().catch(() => null)
      setMyVote(existing)
      setStatus(existing ? 'idle' : 'error')
    }
  }

  return { settings, stats, myVote, status, vote }
}
