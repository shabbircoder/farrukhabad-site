import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { admin } from './config.js'

export const loginAdmin = (email, password) => signInWithEmailAndPassword(admin.auth, email, password)
export const logoutAdmin = () => signOut(admin.auth)

// Admin = signed in AND a document admins/{uid} exists (created by hand).
export function watchAdmin(onChange) {
  return onAuthStateChanged(admin.auth, async (user) => {
    if (!user) return onChange({ user: null, allowed: false })
    try {
      const snap = await getDoc(doc(admin.db, 'admins', user.uid))
      onChange({ user, allowed: snap.exists() })
    } catch {
      onChange({ user, allowed: false })
    }
  })
}
