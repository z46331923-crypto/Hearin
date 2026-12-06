<template>
  <view class="brush-artwork" :aria-busy="status !== 'ready' && status !== 'unavailable'">
    <svg width="95" height="73.8" viewBox="0 0 95 73.8" fill="none" aria-hidden="true"
      v-html="artworkSvg" @error.capture="imageFailed = true" />
    <image v-if="status !== 'ready' || imageFailed" class="state-icon"
      :class="{ spinning: status !== 'unavailable' && !imageFailed }"
      :src="status === 'unavailable' || imageFailed ? '/static/home-preview/image-off.svg' : '/static/import-feedback/loader.svg'" />
  </view>
</template>

<script setup>
import { computed, getCurrentInstance, ref, watch } from 'vue'
const props = defineProps({ src: String, colors: Array, status: { type: String, default: 'pending' } })
const uid = getCurrentInstance().uid
const maskId = 'brush-mask-' + uid
const gradientId = 'brush-gradient-' + uid
const fadeId = 'brush-fade-' + uid
const photoMaskId = 'brush-photo-' + uid
const imageFailed = ref(false)
watch(() => props.src, () => { imageFailed.value = false })
const escapeAttribute = value => String(value).replace(/[&"<>']/g, character => ({
  '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', "'": '&apos;'
}[character]))
// uni-app transforms template <image> into its HTML wrapper, including inside
// SVG. Use SVG markup for these native image nodes; every dynamic value is
// escaped or validated, and no Track title/filename is inserted into markup.
const artworkSvg = computed(() => {
  const colors = props.colors?.length === 8 && props.colors.every(color => /^#[0-9a-f]{6}$/i.test(color))
    ? props.colors : Array(8).fill('#132736')
  const stops = colors.map((color, index) => `<stop offset="${(index + .5) / 8}" stop-color="${color}"/>`).join('')
  const content = props.status === 'ready' && props.src && !imageFailed.value
    ? `<rect x="48.64" y="9.12" width="72.96" height="78.28" fill="url(#${gradientId})"/>
       <image href="${escapeAttribute(props.src)}" x="3.04" y="8.36" width="63.6992" height="64.6" preserveAspectRatio="xMidYMid slice" mask="url(#${photoMaskId})"/>`
    : '<rect width="95" height="73.8" fill="#132736"/>'
  return `<defs>
    <mask id="${maskId}" maskUnits="userSpaceOnUse" x="3" y="5" width="92" height="72" style="mask-type:alpha">
      <image href="/static/Hearin_Compact_Brush_Mask.png" x="3.04" y="5.32" width="91.4727" height="71.44" preserveAspectRatio="none"/>
    </mask>
    <linearGradient id="${gradientId}" x1="0" y1="8.36" x2="0" y2="72.96" gradientUnits="userSpaceOnUse">${stops}</linearGradient>
    <linearGradient id="${fadeId}" x1="58.7392" y1="0" x2="66.7392" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="${photoMaskId}" maskUnits="userSpaceOnUse" x="3.04" y="8.36" width="63.6992" height="64.6" style="mask-type:alpha">
      <rect x="3.04" y="8.36" width="63.6992" height="64.6" fill="url(#${fadeId})"/>
    </mask>
  </defs><g mask="url(#${maskId})">${content}</g>`
})
</script>

<style scoped>
.brush-artwork { position: relative; width: 95px; height: 73.8px; flex: none; overflow: hidden; }
.brush-artwork svg { display: block; }
.state-icon { position: absolute; left: 22.8896px; top: 28.66px; width: 24px; height: 24px; }
.spinning { animation: spin 1200ms linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinning { animation: none; } }
</style>
