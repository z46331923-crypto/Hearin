import { ref, computed, onScopeDispose } from 'vue'
import { getTracks } from '../services/trackStorage.js'

export const useAllMedia = () => {
  // Keep storage order separate from the newest-first presentation.
  const tracks = ref([])
  const loading = ref(true)
  const error = ref(false)
  const hasLoadedAllTracks = ref(false)
  const active = ref(false)
  let version = 0
  let mutationVersion = 0
  const displayTracks = computed(() => tracks.value.slice().sort((a, b) =>
    b.createdAt - a.createdAt || a.id.localeCompare(b.id)))
  const refresh = async () => {
    if (!active.value) return
    const request = ++version
    const mutation = mutationVersion
    loading.value = true
    error.value = false
    try {
      const saved = await getTracks()
      if (!active.value || request !== version) return
      if (mutation !== mutationVersion) return refresh()
      tracks.value = saved
      hasLoadedAllTracks.value = true
    } catch {
      if (active.value && request === version) error.value = true
    } finally {
      if (request === version) loading.value = false
    }
  }
  const onSaved = track => {
    mutationVersion += 1
    tracks.value = [...tracks.value.filter(item => item.id !== track.id), track]
      .sort((a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id))
  }
  const show = () => { active.value = true; return refresh() }
  const hide = () => { active.value = false; version += 1; loading.value = false }
  onScopeDispose(hide)
  return { tracks, displayTracks, loading, error, hasLoadedAllTracks, active, refresh, onSaved, show, hide }
}
