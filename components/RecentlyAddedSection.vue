<template>
  <view class="recent" :class="{ 'without-tracks': !tracks.length }">
    <view class="section-head">
      <text class="heading">最近添加</text>
      <view class="all" role="link" @click="$emit('all')">全部<image class="chevron" src="/static/home-preview/all-chevron.svg" /></view>
    </view>
    <view v-if="!tracks.length" class="state" :aria-busy="loading" role="status" aria-live="polite">
      <image v-if="loading" class="state-icon spinning" src="/static/import-feedback/loader.svg" />
      <template v-else>
        <image class="state-icon" :src="'/static/home-preview/' + (error ? 'alert-circle.svg' : 'images-empty.svg')" />
        <text class="state-title">{{ error ? '暂时无法加载媒体' : '这里空空的~' }}</text>
        <text class="state-detail">{{ error ? '请稍后重试' : '点击下方导入按钮，添加你的媒体' }}</text>
      </template>
    </view>
    <button v-for="track in tracks" :key="track.id" class="track" :aria-label="'播放 ' + track.title" @click="$emit('play', track.id)">
      <slot name="artwork" :track="track" />
      <view class="track-info">
        <text class="track-title">{{ track.title }}</text>
        <text class="metadata">Original Video · {{ formatDuration(track.duration) }}</text>
      </view>
      <image class="more" src="/static/home-preview/more.svg" @click.stop />
    </button>
  </view>
</template>

<script setup>
defineProps({ tracks: { type: Array, required: true }, loading: Boolean, error: Boolean })
defineEmits(['play', 'all'])
const formatDuration = value => {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return '—'
  const seconds = Math.floor(value)
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0')
}
</script>

<style scoped>
@font-face { font-family: 'Hearin Recent Noto'; font-style: normal; font-weight: 500; font-display: swap; src: url('/static/fonts/noto-sans-sc/recent-500.ttf') format('truetype'); }
.recent { margin-top: 15px; padding: 0 15px 15px; }
.without-tracks { padding-bottom: 0; }
.section-head { height: 57px; padding: 0 5px; display: flex; align-items: center; justify-content: space-between; }
.heading { display: block; font-family: 'Hearin Home Noto', sans-serif; font-weight: 500; font-size: 16px; line-height: 19px; color: white; }
.all { display: flex; align-items: center; gap: 4px; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; line-height: 17px; color: var(--hearin-muted); font-size: 14px; }
.chevron { width: 16px; height: 16px; }
.track { height: 73.8px; width: 100%; margin: 0; padding: 0; border: 0; border-radius: 0; background: transparent; color: var(--hearin-text); display: flex; align-items: center; text-align: left; font: inherit; }
.track::after { border: 0; }
.section-head + .track { margin-top: 7px; }
.track-info { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; padding: 10px; box-sizing: border-box; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; font-size: 11px; line-height: 13px; }
.track-title, .metadata { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.metadata { color: var(--hearin-muted); }
.more { width: 24px; height: 24px; flex: none; }
/* Figma Empty State: a centered 45px icon, 17px/14px text, 10px gaps. */
.state { margin-top: 22px; min-height: 344px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 10px; text-align: center; font-family: 'Hearin Recent Noto', sans-serif; font-weight: 500; }
.state-icon { width: 45px; height: 45px; flex: none; }
.state-title { font-size: 14px; line-height: 17px; color: var(--hearin-text); }
.state-detail { font-size: 12px; line-height: 14px; color: var(--hearin-muted); }
.spinning { animation: spin 1200ms linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinning { animation: none; } }
</style>
