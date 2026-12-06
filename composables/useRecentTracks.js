import { ref, computed, watch, nextTick, onScopeDispose } from 'vue'
import { getTracks } from '../services/trackStorage.js'
import { createTrackCoverCache } from '../services/trackCoverCache.js'

export const useRecentTracks = (isImporting) => {
  const tracks = ref([])
  const covers = ref({})
  const loading = ref(false)
  const error = ref(false)
  const active = ref(false)
  let requestVersion = 0
  let mutationVersion = 0
  const recentTracks = computed(() => tracks.value.slice().sort((a, b) =>
    b.createdAt - a.createdAt || a.id.localeCompare(b.id)
  ).slice(0, 3))
  const cache = createTrackCoverCache({
    onChange: value => { covers.value = value },
    afterRender: callback => { void nextTick(callback) }
  })

  const refresh = async () => {
    if (!active.value) return
    const request = ++requestVersion
    const mutation = mutationVersion
    loading.value = true
    error.value = false
    try {
      const saved = await getTracks()
      if (!active.value || request !== requestVersion) return
      // A read started before onSaved must not overwrite the newly saved Track.
      if (mutation !== mutationVersion) return refresh()
      tracks.value = saved
    } catch {
      if (active.value && request === requestVersion) error.value = true
    } finally {
      if (request === requestVersion) loading.value = false
    }
  }
  const onSaved = track => {
    mutationVersion += 1
    tracks.value = [...tracks.value.filter(item => item.id !== track.id), track]
      .sort((a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id))
  }
  const show = () => { active.value = true; return refresh() }
  const hide = () => {
    active.value = false
    requestVersion += 1
    loading.value = false
    cache.clear()
  }
  // Do not compete with FFmpeg and the Import Feedback thumbnail decoder.
  watch([recentTracks, active, isImporting], () => {
    cache.retain(active.value && !isImporting.value ? recentTracks.value : [])
  }, { flush: 'post' })
  onScopeDispose(hide)
  return { tracks, recentTracks, covers, loading, error, refresh, onSaved, show, hide }
}
