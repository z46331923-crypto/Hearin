import { ref, watch, nextTick, onScopeDispose } from 'vue'
import { createTrackCoverCache } from '../services/trackCoverCache.js'

export const useAllMediaCovers = (tracks, active) => {
  const covers = ref({})
  const visible = new Set()
  // Reuse the existing serial decoder and its abort/late-result URL cleanup.
  // At most 24 near-viewport entries are retained; no whole-library decoding.
  const cache = createTrackCoverCache({
    onChange: value => { covers.value = value },
    afterRender: callback => { void nextTick(callback) }
  })
  const retain = () => cache.retain(active.value
    ? tracks.value.filter(track => visible.has(track.id)).slice(0, 24) : [])
  const setVisible = (id, value) => {
    if (value) visible.add(id)
    else visible.delete(id)
    retain()
  }
  watch([tracks, active], () => {
    const ids = new Set(tracks.value.map(track => track.id))
    for (const id of visible) if (!ids.has(id)) visible.delete(id)
    if (!active.value) visible.clear()
    retain()
  }, { flush: 'post' })
  onScopeDispose(() => { visible.clear(); cache.clear() })
  return { covers, setVisible }
}
