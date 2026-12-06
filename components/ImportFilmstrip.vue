<template>
  <TransitionGroup name="film" tag="div" class="filmstrip">
    <view v-for="entry in visibleItems" :key="entry.item.id" class="film-card"
      :class="{ current: entry.offset === 0, side: entry.offset !== 0, cancelling }"
      :style="{ '--offset': entry.offset, '--progress': entry.offset === 0 ? progress : 100 }">
      <image src="/static/import-feedback/placeholder.svg" class="film-image placeholder" :style="{ opacity: entry.item.thumbnail ? 0 : .9 }" mode="aspectFill" />
      <Transition name="artwork">
        <image v-if="entry.item.thumbnail" :src="entry.item.thumbnail"
          class="film-image artwork" mode="aspectFill" :aria-label="entry.item.name" />
      </Transition>
      <svg v-if="entry.offset === 0" class="frame" viewBox="-4 -4 98 142" fill="none" aria-hidden="true">
        <path class="base" :d="outline" />
        <path class="line" :d="outline" pathLength="100" :stroke-dasharray="progress + ' 100'" />
        <path v-if="progress < 100 && !cancelling" class="tip" :d="outline" pathLength="100"
          stroke-dasharray="0.4 100" :stroke-dashoffset="-Math.max(0, progress - 0.4)" />
      </svg>
    </view>
  </TransitionGroup>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  items: { type: Array, required: true },
  currentIndex: Number,
  progress: Number,
  cancelling: Boolean,
  success: Boolean
})
const outline = 'M45 1H79Q89 1 89 11V123Q89 133 79 133H11Q1 133 1 123V11Q1 1 11 1Z'
const visibleItems = computed(() => props.items
  .map((item, index) => ({ item, offset: index - props.currentIndex }))
  .filter(entry => Math.abs(entry.offset) <= 1 && !(props.success && entry.offset > 0)))
</script>

<style scoped>
.filmstrip { position: relative; width: 100%; height: 140px; flex: none; }
.film-card { position: absolute; left: 50%; top: 10px; width: 84px; height: 126px; margin-left: -42px; transform: translateX(calc(var(--offset) * 84px)); transition: transform 320ms ease, opacity 320ms ease, filter 320ms ease; }
.film-image { display: block; width: 84px; height: 126px; border-radius: 10px; opacity: .9; }
.placeholder { transition: opacity 120ms ease; }
.artwork { position: absolute; inset: 0; }
.artwork-enter-active { transition: opacity 120ms ease; }
.artwork-enter-from { opacity: 0; }
.side { transform: translateX(calc(var(--offset) * 84px)) scale(.7619); opacity: .45; filter: blur(1.5px); }
.current { z-index: 1; }
.frame { position: absolute; width: 98px; height: 142px; left: -7px; top: -8px; overflow: visible; pointer-events: none; }
.base, .line, .tip { stroke: #8cb6c8; stroke-width: 1px; }
.base { stroke-opacity: .2; }
.line { stroke-opacity: .7; filter: drop-shadow(0 0 1.5px #8cb6c8); transition: stroke-dasharray 300ms ease; }
.tip { animation: breathe 1600ms ease-in-out infinite; filter: drop-shadow(0 0 1.5px #8cb6c8); transition: stroke-dashoffset 300ms ease; }
.film-enter-from { transform: translateX(168px) scale(.7619); opacity: 0; }
.film-leave-active { display: none; }
.film-leave-to { transform: translateX(-168px) scale(.7619); opacity: 0; }
@keyframes breathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .film-card, .line, .tip, .artwork-enter-active, .placeholder { transition: none; }
  .tip { animation: none; }
}
</style>
