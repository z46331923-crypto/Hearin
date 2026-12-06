<template>
  <Transition name="feedback" @after-leave="afterLeave">
    <view v-if="visible" class="feedback-overlay" @click.stop @touchmove.self.prevent>
      <view class="feedback-sheet" :class="{ dragging }" :style="{ transform: dragOffset ? 'translateY(' + dragOffset + 'px)' : undefined }" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
        <view class="handle-touch" @touchstart="startDrag" @touchmove.prevent="moveDrag" @touchend="endDrag" @touchcancel="resetDrag">
          <view class="handle" />
        </view>
        <view class="status-section" role="status" aria-live="polite">
          <image :key="status" class="status-icon" :class="{ spinning: status === 'loading' }"
            :src="'/static/import-feedback/' + (status === 'success' ? 'success' : 'loader') + '.svg'" />
          <text id="feedback-title">{{ cancelling ? '正在取消导入…' : status === 'success'
            ? total + '/' + total + ' 导入完成！' : current + '/' + total + ' 导入中…请不要关闭页面' }}</text>
        </view>
        <ImportFilmstrip :items="items" :current-index="currentIndex" :progress="progress"
          :cancelling="cancelling" :success="status === 'success'" />
        <button v-if="status === 'loading'" class="cancel" :disabled="cancelling" @click="$emit('cancel')">
          {{ cancelling ? '正在取消…' : '取消导入' }}
        </button>
      </view>
    </view>
  </Transition>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import ImportFilmstrip from './ImportFilmstrip.vue'
const props = defineProps({
  visible: Boolean, status: String, cancelling: Boolean, current: Number,
  total: Number, items: Array, currentIndex: Number, progress: Number
})
const emit = defineEmits(['cancel', 'dismiss', 'closed'])
let startY = null
const dragging = ref(false)
const dragOffset = ref(0)
const resetDrag = () => {
  startY = null
  dragging.value = false
  dragOffset.value = 0
}
const moveDrag = event => {
  if (startY !== null && props.status === 'success') {
    dragging.value = true
    dragOffset.value = Math.max(0, event.touches[0].clientY - startY)
  }
}
let lockedScroll = null
let oldBodyStyle
const releaseScrollLock = () => {
  if (lockedScroll === null) return
  document.body.style.cssText = oldBodyStyle
  window.scrollTo(0, lockedScroll)
  lockedScroll = null
}
const afterLeave = () => {
  releaseScrollLock()
  emit('closed')
}
watch(() => props.visible, visible => {
  if (!visible) {
    releaseScrollLock()
    return
  }
  if (lockedScroll !== null) return
  lockedScroll = window.scrollY
  oldBodyStyle = document.body.style.cssText
  Object.assign(document.body.style, {
    position: 'fixed', top: -lockedScroll + 'px', width: '100%', overflow: 'hidden'
  })
}, { immediate: true })
const startDrag = event => {
  startY = props.status === 'success' ? event.touches[0].clientY : null
}
const endDrag = event => {
  if (props.status === 'success' && startY !== null && event.changedTouches[0].clientY - startY > 60) {
    emit('dismiss')
  }
  resetDrag()
}
onUnmounted(releaseScrollLock)
</script>

<style scoped>
@font-face { font-family: 'Hearin Noto'; font-style: normal; font-weight: 300; font-display: swap; src: url('/static/fonts/noto-sans-sc/300.ttf') format('truetype'); }
@font-face { font-family: 'Hearin Noto'; font-style: normal; font-weight: 400; font-display: swap; src: url('/static/fonts/noto-sans-sc/400.ttf') format('truetype'); }

.feedback-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.45); display: flex; align-items: flex-end; }
.feedback-sheet { width: 100%; box-sizing: border-box; min-height: calc(330px + env(safe-area-inset-bottom, 0px)); max-height: calc(100dvh - 16px); overflow-y: auto; overscroll-behavior: contain; background: #132736; border-radius: 30px 30px 0 0; padding: 0 24px calc(12px + env(safe-area-inset-bottom, 0px)); color: #97a7b5; font-family: 'Hearin Noto', sans-serif; }
.feedback-sheet { transition: transform 220ms ease-out; }
.dragging { transition: none; }
.handle-touch { height: 44px; display: flex; justify-content: center; padding-top: 15px; box-sizing: border-box; touch-action: none; }
.handle { width: 36px; height: 4px; border-radius: 2px; background: #243948; }
.status-section { height: 112px; display: flex; flex-direction: column; align-items: center; gap: 8px; padding-top: 15px; box-sizing: border-box; font-size: 11px; line-height: 16px; text-align: center; }
.status-icon { width: 40px; height: 40px; flex: none; }
.spinning { animation: spin 1200ms linear infinite; }
.cancel { width: 96px; min-height: 44px; margin: 8px auto 0; padding: 0; display: flex; align-items: center; justify-content: center; font-family: 'Hearin Noto', sans-serif; font-size: 11px; font-weight: 300; line-height: 16px; color: #97a7b5; background: transparent; border: 0; }
.cancel::after { border: 0; }
.cancel[disabled] { color: #97a7b5; background: transparent; }
.feedback-enter-active, .feedback-leave-active { transition: background-color 180ms ease; }
.feedback-enter-active .feedback-sheet { transition: transform 280ms ease-out; }
.feedback-leave-active .feedback-sheet { transition: transform 220ms ease-in; }
.feedback-enter-from, .feedback-leave-to { background-color: transparent; }
.feedback-enter-from .feedback-sheet, .feedback-leave-to .feedback-sheet { transform: translateY(100%); }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .spinning { animation: none; }
  .feedback-enter-active .feedback-sheet, .feedback-leave-active .feedback-sheet { transition: opacity 120ms ease; transform: none; }
  .feedback-enter-from .feedback-sheet, .feedback-leave-to .feedback-sheet { opacity: 0; transform: none; }
}
</style>
