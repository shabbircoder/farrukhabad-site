// Shrinks a photo in the browser so it fits inside one Firestore document (free plan).
const MAX_CHARS = 700_000

export async function compressImage(file) {
  const bitmap = await createImageBitmap(file)
  let width = Math.min(bitmap.width, 1280)
  for (let attempt = 0; attempt < 6; attempt++) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round((bitmap.height * width) / bitmap.width)
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const url = canvas.toDataURL('image/jpeg', 0.75)
    if (url.length <= MAX_CHARS) return url
    width = Math.round(width * 0.75)
  }
  throw new Error('Image is too large. Choose a smaller photo.')
}

export function youtubeId(link) {
  const match = link.trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)
  return match ? match[1] : ''
}
