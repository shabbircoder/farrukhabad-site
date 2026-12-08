import { signInAnonymously } from 'firebase/auth'
import { doc, getDoc, increment, onSnapshot, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore'
import { admin, visitor } from './config.js'

const DEFAULT_SETTINGS = { pollOpen: true, showResults: true }

export function watchSettings(onData, onError) {
  return onSnapshot(
    doc(visitor.db, 'settings', 'site'),
    (snap) => onData({ ...DEFAULT_SETTINGS, ...snap.data() }),
    onError,
  )
}

export function watchStats(onData, onError, db = visitor.db) {
  return onSnapshot(doc(db, 'stats', 'poll'), (snap) => onData(snap.data() ?? {}), onError)
}

// Returns the option this browser already chose, or null. Does not create an account.
export async function getMyVote() {
  await visitor.auth.authStateReady()
  const user = visitor.auth.currentUser
  if (!user) return null
  const snap = await getDoc(doc(visitor.db, 'votes', user.uid))
  return snap.exists() ? snap.data().choice : null
}

export async function castVote(choice) {
  await visitor.auth.authStateReady()
  // Anonymous sign-in is invisible: no name, mobile or email is asked.
  const user = visitor.auth.currentUser ?? (await signInAnonymously(visitor.auth)).user
  const batch = writeBatch(visitor.db)
  batch.set(doc(visitor.db, 'votes', user.uid), { choice, createdAt: serverTimestamp() })
  batch.set(
    doc(visitor.db, 'stats', 'poll'),
    { [choice]: increment(1), total: increment(1) },
    { merge: true },
  )
  await batch.commit()
}

export function saveSettings(settings) {
  return setDoc(doc(admin.db, 'settings', 'site'), {
    pollOpen: settings.pollOpen,
    showResults: settings.showResults,
  })
}
