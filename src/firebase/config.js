import { initializeApp } from 'firebase/app'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const env = import.meta.env
const options = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

export const isConfigured = Boolean(options.apiKey && options.projectId)

function connect(name) {
  if (!isConfigured) return { auth: null, db: null }
  const app = initializeApp(options, name)
  if (env.VITE_RECAPTCHA_SITE_KEY) {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(env.VITE_RECAPTCHA_SITE_KEY),
      isTokenAutoRefreshEnabled: true,
    })
  }
  return { auth: getAuth(app), db: getFirestore(app) }
}

// Two separate app instances, so an admin login never mixes with a visitor's vote.
export const visitor = connect('visitor')
export const admin = connect('admin')
