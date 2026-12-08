import {
  addDoc, collection, deleteDoc, doc, getDoc, limit, onSnapshot, orderBy, query,
  serverTimestamp, updateDoc, where,
} from 'firebase/firestore'
import { admin, visitor } from './config.js'

const toPost = (snap) => ({ id: snap.id, ...snap.data() })

// types: e.g. ['news', 'video'] or ['photo']
export function watchPosts(types, count, onData, onError, db = visitor.db) {
  const q = query(
    collection(db, 'posts'),
    where('type', 'in', types),
    orderBy('createdAt', 'desc'),
    limit(count),
  )
  return onSnapshot(q, (snap) => onData(snap.docs.map(toPost)), onError)
}

export async function getPost(id) {
  const snap = await getDoc(doc(visitor.db, 'posts', id))
  return snap.exists() ? toPost(snap) : null
}

export function createPost(data) {
  return addDoc(collection(admin.db, 'posts'), { ...data, createdAt: serverTimestamp() })
}

export function updatePost(id, data) {
  return updateDoc(doc(admin.db, 'posts', id), data)
}

export function deletePost(id) {
  return deleteDoc(doc(admin.db, 'posts', id))
}
