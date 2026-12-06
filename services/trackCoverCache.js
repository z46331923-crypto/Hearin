import { getMedia } from './trackStorage.js'
import { readVideoThumbnail } from './videoThumbnail.js'
import { readBrushPalette } from './brushPalette.js'

// One cache belongs to one Home instance. It never writes to IndexedDB.
export const createTrackCoverCache = ({ onChange, afterRender }) => {
  const entries = new Map()
  let running = false
  const notify = () => onChange(Object.fromEntries(Array.from(entries.values(), entry => [
    entry.track.id, { url: entry.url, colors: entry.colors, status: entry.status }
  ])))
  const release = url => { if (url) afterRender(() => URL.revokeObjectURL(url)) }
  const keyOf = track => JSON.stringify([track.id, track.mediaId])
  const isCurrent = entry => entries.get(entry.key) === entry && !entry.controller.signal.aborted

  const pump = async () => {
    if (running) return
    running = true
    try {
      let entry
      while ((entry = Array.from(entries.values()).find(item => item.status === 'pending'))) {
        entry.status = 'loading'
        notify()
        let url = null
        let colors = null
        try {
          if (!entry.track.mediaId) throw new Error('Track has no original media')
          const media = await getMedia(entry.track.mediaId)
          if (isCurrent(entry)) url = await readVideoThumbnail(media.blob, entry.controller.signal)
          if (url && isCurrent(entry)) colors = await readBrushPalette(url, entry.controller.signal)
        } catch {
          // An unavailable cover must not remove a Track or fail an import.
        }
        if (!isCurrent(entry)) {
          release(url)
          continue
        }
        entry.url = url
        entry.colors = colors
        entry.status = url ? 'ready' : 'unavailable'
        notify()
      }
    } finally {
      running = false
    }
  }

  const retain = tracks => {
    const wanted = new Set(tracks.map(keyOf))
    for (const [key, entry] of entries) {
      if (wanted.has(key)) continue
      entry.controller.abort()
      entries.delete(key)
      release(entry.url)
    }
    for (const track of tracks) {
      const key = keyOf(track)
      if (!entries.has(key)) entries.set(key, {
        key, track, controller: new AbortController(), url: null, status: 'pending'
      })
    }
    notify()
    void pump()
  }
  return { retain, clear: () => retain([]) }
}
