<template>
  <view ref="row" class="media-row" :class="{ 'search-result': searching }" role="button"
    :aria-label="'播放 ' + track.title" :aria-disabled="playDisabled" :tabindex="playDisabled ? -1 : 0"
    @click="play" @keydown.enter.prevent="play" @keydown.space.prevent="play">
    <text v-if="!searching" class="number">{{ String(index + 1).padStart(2, '0') }}</text>
    <view v-if="!searching" class="artwork">
      <image v-if="cover?.url && !imageFailed" class="cover" :src="cover.url" mode="aspectFill" @error="imageFailed = true" />
      <image v-else class="placeholder" :class="{ spinning: pending }" :src="pending ? '/static/import-feedback/loader.svg' : '/static/home-preview/image-off.svg'" />
    </view>
    <view class="info">
      <text class="title" :title="track.title">{{ track.title }}</text>
      <text class="detail" :title="source">{{ source }}</text>
      <text class="detail">{{ duration }}</text>
    </view>
    <view class="actions" aria-hidden="true" @click.stop>
      <image src="/static/all-media/heart.svg" />
      <image src="/static/all-media/more.svg" />
    </view>
  </view>
</template>
<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
const props = defineProps({ track: { type: Object, required: true }, index: Number, cover: Object, active: Boolean, searching: Boolean, playDisabled: Boolean })
const emit = defineEmits(['visibility', 'play'])
const play = () => { if (!props.playDisabled) emit('play', props.track.id) }
const row = ref(null)
const imageFailed = ref(false)
const pending = computed(() => !props.cover || ['pending', 'loading'].includes(props.cover.status))
const source = computed(() => props.track.originalFileName || props.track.mediaType || '—')
const duration = computed(() => {
  const value = props.track.duration
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return '—'
  const seconds = Math.floor(value)
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0')
})
let observer
let detach
let generation = 0
const disconnect = () => {
  observer?.disconnect()
  observer = undefined
  detach?.()
  detach = undefined
  emit('visibility', props.track.id, false)
}
watch(() => props.cover?.url, () => { imageFailed.value = false })
watch(() => props.active, async enabled => {
  const request = ++generation
  disconnect()
  if (!enabled) return
  await nextTick()
  if (request !== generation) return
  // #ifdef H5
  const element = row.value?.$el || row.value
  if (!element) return
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(entries => {
      if (request === generation) emit('visibility', props.track.id, entries[0].isIntersecting)
    }, { rootMargin: '176px 0px' })
    observer.observe(element)
  } else {
    const check = () => {
      const bounds = element.getBoundingClientRect()
      emit('visibility', props.track.id, bounds.bottom > -176 && bounds.top < window.innerHeight + 176)
    }
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    detach = () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
    check()
  }
  // #endif
}, { immediate: true, flush: 'post' })
onBeforeUnmount(() => { generation += 1; disconnect() })
</script>
<style scoped>
.media-row { position: relative; height: 88px; display: flex; align-items: center; min-width: 0; padding: 0 20px; box-sizing: border-box; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; }
.media-row::after { content: ''; position: absolute; bottom: 0; left: 58px; right: 20px; height: 1px; background: #243948; opacity: .4; }
.search-result { height: 80px; }
.search-result::after { display: none; }
.number { width: 27px; margin-right: 10px; flex: none; color: var(--hearin-muted); font-size: 13px; line-height: 16px; }
.artwork { width: 48px; height: 48px; border-radius: 6px; flex: none; overflow: hidden; background: var(--hearin-surface); display: flex; align-items: center; justify-content: center; }
.cover { width: 48px; height: 48px; }
.placeholder { width: 24px; height: 24px; }
.info { flex: 1; min-width: 0; padding: 10px; margin-left: 10px; display: flex; flex-direction: column; gap: 4px; }
.title, .detail { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; letter-spacing: 0; }
.title { font-size: 13px; line-height: 16px; color: white; }
.detail { font-size: 10px; line-height: 12px; color: var(--hearin-muted); }
.actions { flex: none; display: flex; gap: 12px; }
.actions image { width: 24px; height: 24px; }
.spinning { animation: spin 1.2s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinning { animation: none; } }
</style>
