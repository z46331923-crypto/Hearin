<template>
  <view ref="root" class="sort-menu">
    <button class="sort-trigger" aria-label="排序方式" aria-haspopup="menu" :aria-expanded="open" :disabled="!active" @click="open = !open">
      <image src="/static/all-media/sort.svg" /><text>{{ label }}</text><image src="/static/all-media/chevron.svg" />
    </button>
    <view v-if="open" class="sort-popup" role="menu" aria-label="媒体排序">
      <button v-for="option in TRACK_SORT_OPTIONS" :key="option.value" class="sort-option" :class="{ selected: value === option.value }"
        :aria-label="option.label" role="menuitemradio" :aria-checked="value === option.value" @click.stop="select(option.value)">
        <text class="accessible-label">{{ option.label }}</text>
        <view class="label-art" aria-hidden="true" :style="{ '--label-image': 'url(/static/all-media/sort-label-' + option.value + '.svg)' }" /><image v-if="value === option.value" class="check" src="/static/all-media/check.svg" />
      </button>
    </view>
  </view>
</template>
<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { TRACK_SORT_OPTIONS } from '../utils/trackSort.js'
const props = defineProps({ value: { type: String, required: true }, active: { type: Boolean, default: true } })
const emit = defineEmits(['select'])
const root = ref(null)
const open = ref(false)
const label = computed(() => TRACK_SORT_OPTIONS.find(option => option.value === props.value)?.label || TRACK_SORT_OPTIONS[0].label)
const select = value => { emit('select', value); open.value = false }
const outside = event => {
  const element = root.value?.$el || root.value
  if (element && !element.contains(event.target)) open.value = false
}
const keydown = event => { if (event.key === 'Escape') open.value = false }
const detach = () => {
  // #ifdef H5
  document.removeEventListener('pointerdown', outside, true)
  document.removeEventListener('keydown', keydown)
  // #endif
}
watch(open, value => {
  detach()
  // #ifdef H5
  if (value) {
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('keydown', keydown)
  }
  // #endif
}, { flush: 'sync' })
watch(() => props.active, value => { if (!value) open.value = false })
onBeforeUnmount(detach)
</script>
<style scoped>
.sort-menu { position: relative; z-index: 2; }
.sort-trigger { height: 40px; margin: 0; padding: 0; display: flex; align-items: center; gap: 4px; background: transparent; color: var(--hearin-muted); font-family: inherit; font-weight: 500; font-size: 12px; line-height: 14px; border-radius: 0; }
.sort-trigger::after, .sort-option::after { border: 0; }
.sort-trigger image { width: 16px; height: 16px; flex: none; }
/* Figma All Media / Sort: x=259,y=177,w=124,h=153 at 393x852. */
.sort-popup { position: absolute; top: 32px; right: -10px; width: 124px; height: 153px; box-sizing: border-box; padding-bottom: 7px; border: 1px solid rgba(140,182,200,.2); border-radius: 4px; background: var(--hearin-surface); overflow: hidden; }
.sort-option { position: relative; width: 100%; height: 36px; margin: 0; padding: 0 12px; display: flex; align-items: center; background: transparent; color: white; border-radius: 0; text-align: left; font-family: inherit; font-size: 13px; font-weight: 400; line-height: 16px; letter-spacing: 0; }
/* Figma's outlined labels preserve its Noto Sans SC Regular glyphs without font fallback. */
.label-art { width: 52px; height: 16px; background: currentColor; -webkit-mask: var(--label-image) center / 52px 16px no-repeat; mask: var(--label-image) center / 52px 16px no-repeat; }
.accessible-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.selected { color: var(--hearin-accent); }
.check { position: absolute; right: 8px; top: 9px; width: 17px; height: 17px; }
</style>
