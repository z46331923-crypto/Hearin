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
      <RecentlyAddedSection :tracks="recent.recentTracks" :loading="recent.loading" :error="recent.error" @play="openRecentTrack" @all="openAllMedia">
        <template #artwork="{ track }">
          <BrushArtwork :src="recent.covers[track.id]?.url" :colors="recent.covers[track.id]?.colors"
            :status="recent.covers[track.id]?.status || 'pending'" />
        </template>
      </RecentlyAddedSection>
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
import { onLoad, onShow, onHide, onUnload } from '@dcloudio/uni-app'
import { useMediaImport } from '../../composables/useMediaImport.js'
import { useRecentTracks } from '../../composables/useRecentTracks.js'
import RecentlyAddedSection from '../../components/RecentlyAddedSection.vue'
import BrushArtwork from '../../components/BrushArtwork.vue'
import ImportFeedbackSheet from '../../components/ImportFeedbackSheet.vue'
import MobileShell from '../../components/MobileShell.vue'
import BottomNavigation from '../../components/BottomNavigation.vue'

// Continue Listening and Mini Player remain isolated Figma fixtures this round.
const transportIcons = ['previous.svg', 'play.svg', 'next.svg', 'queue.svg']
const asset = name => '/static/home-preview/' + name
const active = ref('home')
onLoad(options => {
  if (options?.tab === 'space') active.value = 'space'
  uni.$on('hearin:navigateHome', navigate)
})
const pageVisible = ref(true)
const importTask = useMediaImport({ feedback: true, onSaved: track => recent.onSaved(track) })
const importer = reactive(importTask)
const recent = reactive(useRecentTracks(importTask.isImporting))
// Limit the document scrolling override to this visible H5 route.
const setDocumentScrolling = enabled => {
  // #ifdef H5
  document.documentElement.classList.toggle('hearin-home-preview', enabled)
  // #endif
}
onShow(() => {
  pageVisible.value = true
  setDocumentScrolling(true)
  if (active.value === 'home') void recent.show()
})
onHide(() => { pageVisible.value = false; setDocumentScrolling(false); recent.hide() })
onUnload(() => { uni.$off('hearin:navigateHome', navigate); setDocumentScrolling(false); recent.hide() })

const navigate = page => {
  if (importer.busy || active.value === page) return
  active.value = page
  if (page === 'home') void recent.show()
  else recent.hide()
}
const openAllMedia = () => {
  if (!importer.busy) uni.navigateTo({ url: '/pages/all-media/all-media' })
}
const openRecentTrack = id => {
  if (importer.busy) return
  // Match the existing library: all Tracks in getTracks() order, not the
  // Recently Added display order. Player retains its current playback rules.
  const queue = recent.tracks.slice()
  const currentIndex = queue.findIndex(track => track.id === id)
  if (currentIndex < 0) return
  uni.navigateTo({
    url: '/pages/player/player',
    success: ({ eventChannel }) => eventChannel.emit('openQueue', { tracks: queue, currentIndex }),
    fail: error => console.error('无法打开播放器页面：', error)
  })
}
</script>

<style scoped>
.home { padding: 10px 20px; }
.header, .source, .mini-row, .transport { display: flex; align-items: center; }
.header, .transport { justify-content: space-between; }
.header, .source .details {
  font-family: 'Hearin Inter', sans-serif;
  font-weight: 500;
}
.source .details { gap: 10px; padding: 10px; box-sizing: border-box; font-size: 11px; line-height: 13px; color: white; }
.header { font-size: 14px; line-height: 17px; height: 44px; color: white; }
.icon { width: 24px; height: 24px; flex: none; }
.continue { margin-top: 20px; }
.heading { display: block; font-family: 'Hearin Home Noto', sans-serif; font-weight: 500; font-size: 16px; line-height: 19px; color: white; }
.source { margin-top: 10px; padding: 12px; gap: 12px; }
.source-cover { width: 104px; height: 104px; flex: none; }
.details { display: flex; flex-direction: column; gap: 8px; font-size: 11px; line-height: 15px; }
.mini-info { flex: 1; min-width: 0; padding: 10px; box-sizing: border-box; gap: 10px; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; line-height: 13px; }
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
