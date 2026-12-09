import { ref, computed, onScopeDispose } from 'vue'
import { getTracks } from '../services/trackStorage.js'
import { compareTracks, TRACK_SORT_OPTIONS } from '../utils/trackSort.js'

export const useAllMedia = () => {
  // Keep storage order separate from the newest-first presentation.
  const tracks = ref([])
  const query = ref('')
  const sortMode = ref('recent')
  const searching = computed(() => query.value.length > 0)
  const loading = ref(true)
  const error = ref(false)
  const hasLoadedAllTracks = ref(false)
  const active = ref(false)
  let version = 0
  let mutationVersion = 0
  const displayTracks = computed(() => {
    const keyword = query.value.toLowerCase()
    return tracks.value.filter(track => !searching.value ||
      (typeof track.title === 'string' && track.title.toLowerCase().includes(keyword)))
      .sort((a, b) => compareTracks(a, b, sortMode.value))
  })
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
  const setSortMode = value => {
    if (TRACK_SORT_OPTIONS.some(option => option.value === value)) sortMode.value = value
  }
  const show = () => { sortMode.value = 'recent'; active.value = true; return refresh() }
  const hide = () => { active.value = false; version += 1; loading.value = false }
  onScopeDispose(hide)
  return { tracks, query, searching, sortMode, setSortMode, displayTracks, loading, error, hasLoadedAllTracks, active, refresh, onSaved, show, hide }
}
