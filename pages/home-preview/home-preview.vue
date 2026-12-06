<template>
  <MobileShell>
    <view v-if="active === 'home'" class="home">
      <view class="header"><text>Hearin</text><image :src="asset('search.svg')" class="icon" /></view>
      <view class="continue">
        <text class="heading">继续聆听</text>
        <view class="source">
          <image class="source-cover" mode="aspectFill" :src="asset('continue.png')" />
          <view class="details"><text>Source name</text><text>Source Type</text><text>Track Count</text></view>
        </view>
      </view>
      <view class="recent">
        <view class="section-head">
          <text class="heading">最近添加</text>
          <view class="all">全部<image class="chevron" :src="asset('all-chevron.svg')" /></view>
        </view>
        <view v-for="cover in previewCovers" :key="cover" class="track">
          <image class="brush" :src="asset(cover)" />
          <view class="details track-info"><text>Track Title</text><text class="muted">Original Video · 03:42</text></view>
          <image class="icon" :src="asset('more.svg')" />
        </view>
      </view>
    </view>
    <view v-else>Your Space</view>
    <template #mini>
      <view class="mini">
        <view class="progress"><view /></view>
        <view class="mini-row">
          <image class="mini-cover" mode="aspectFill" :src="asset('mini.png')" />
          <view class="details mini-info"><text>Track Title</text><text class="muted">Metadata</text></view>
          <view class="transport">
            <image v-for="icon in transportIcons" :key="icon" class="icon" :src="asset(icon)" />
          </view>
        </view>
      </view>
    </template>
    <template #navigation>
      <BottomNavigation :active="active" @navigate="navigate" @import="importer.selectVideos" />
    </template>
  </MobileShell>
  <ImportFeedbackSheet :visible="importer.visible && pageVisible" :status="importer.status"
    :cancelling="importer.isCancelling" :current="importer.importCurrent"
    :total="importer.importTotal" :items="importer.items" :current-index="importer.currentIndex"
    :progress="importer.progress" @cancel="importer.cancelImport" @dismiss="importer.dismiss" @closed="importer.finishDismiss" />
</template>

<script setup>
import { ref, reactive } from 'vue'
import { onShow, onHide, onUnload } from '@dcloudio/uni-app'
import { useMediaImport } from '../../composables/useMediaImport.js'
import ImportFeedbackSheet from '../../components/ImportFeedbackSheet.vue'
import MobileShell from '../../components/MobileShell.vue'
import BottomNavigation from '../../components/BottomNavigation.vue'

// Isolated Figma fixture. These images and labels never enter the media library.
const previewCovers = ['brush-1@4x.png', 'brush-2@4x.png', 'brush-3@4x.png']
const transportIcons = ['previous.svg', 'play.svg', 'next.svg', 'queue.svg']
const asset = name => '/static/home-preview/' + name
const active = ref('home')
const pageVisible = ref(true)
// Limit the document scrolling override to this visible H5 route.
const setDocumentScrolling = enabled => {
  // #ifdef H5
  document.documentElement.classList.toggle('hearin-home-preview', enabled)
  // #endif
}
onShow(() => { pageVisible.value = true; setDocumentScrolling(true) })
onHide(() => { pageVisible.value = false; setDocumentScrolling(false) })
onUnload(() => setDocumentScrolling(false))

const importer = reactive(useMediaImport({ feedback: true }))
const navigate = page => {
  if (!importer.busy) active.value = page
}
</script>

<style scoped>
.home { padding: 10px 20px; }
.header, .source, .section-head, .all, .track, .mini-row, .transport { display: flex; align-items: center; }
.header, .section-head, .transport { justify-content: space-between; }
.header, .source .details {
  font-family: 'Hearin Inter', sans-serif;
  font-weight: 500;
}
.source .details { gap: 10px; font-size: 11px; line-height: 13px; color: white; }
.header { font-size: 14px; line-height: 17px; height: 44px; color: white; }
.icon { width: 24px; height: 24px; flex: none; }
.continue { margin-top: 20px; }
.heading { display: block; font-size: 16px; line-height: 21px; color: white; }
.source { padding: 20px 12px 12px; gap: 22px; }
.source-cover { width: 104px; height: 104px; flex: none; }
.details { display: flex; flex-direction: column; gap: 8px; font-size: 11px; line-height: 15px; }
.recent { margin-top: 15px; padding: 0 15px 15px; }
.section-head { height: 57px; padding: 0 5px; }
.all { gap: 4px; line-height: 17px; color: var(--hearin-muted); font-size: 14px; }
.chevron { width: 16px; height: 16px; }
.track { height: 73.8px; }
.section-head + .track { margin-top: 7px; }
.brush { width: 95px; height: 73.8px; flex: none; }
.track-info, .mini-info { flex: 1; min-width: 0; margin-left: 10px; }
.track-info { gap: 2px; }
.muted { color: var(--hearin-muted); }
.mini { margin: 0 20px 10px; padding: 10px 0; }
.progress { height: 3px; background: var(--hearin-surface); border-radius: 1.5px; overflow: hidden; }
.progress > view { height: 100%; width: 28.33%; border-radius: inherit; background: var(--hearin-accent); }
.mini-row { height: 56px; margin-top: 10px; }
.mini-cover { width: 48px; height: 48px; border-radius: var(--hearin-cover-radius); }
.transport { width: 53%; justify-content: flex-start; column-gap: min(6.36vw, calc((100% - 96px) / 3), 25px); }
.transport .icon:last-child { margin-left: auto; }
</style>

<style>
/* Override uni-app's viewport-sized body while this route is visible. */
html.hearin-home-preview,
html.hearin-home-preview body {
  height: auto;
  min-height: 100%;
  overflow: visible;
}
</style>
