<template>
  <MobileShell>
    <view class="all-media" :class="{ searching: library.searching }">
      <view class="header">
        <button class="back" aria-label="返回上级" :disabled="importer.busy" @click="goBack"><image src="/static/home-preview/all-chevron.svg" /></button>
        <view class="header-info"><text class="heading">全部媒体</text><text v-if="library.hasLoadedAllTracks && !library.searching" class="count">{{ library.tracks.length }} 曲目</text></view>
      </view>
      <view class="search">
        <image src="/static/home-preview/search.svg" />
        <input v-model="library.query" class="search-input" type="text" confirm-type="search" :maxlength="-1"
          placeholder="搜索媒体库" placeholder-class="search-placeholder" aria-label="搜索媒体库" />
        <button v-if="library.searching" class="clear-search" aria-label="清除搜索" @click="library.query = ''"><image src="/static/all-media/clear.svg" /></button>
      </view>
      <view v-if="!library.searching" class="action-bar">
        <view class="play-all" role="button" :aria-disabled="!canPlay" :tabindex="canPlay ? 0 : -1"
          @click="playAll" @keydown.enter.prevent="playAll" @keydown.space.prevent="playAll"><image src="/static/all-media/play-all.svg" /><text>播放全部</text></view>
        <MediaSortMenu :value="library.sortMode" :active="pageVisible && !importer.busy" @select="library.setSortMode" />
      </view>
      <view v-if="!library.tracks.length && (!library.searching || library.loading || library.error || !library.hasLoadedAllTracks)" class="state" role="status" aria-live="polite" :aria-busy="library.loading">
        <image class="state-icon" :class="{ spinning: library.loading }" :src="stateIcon" />
        <template v-if="!library.loading">
          <text class="state-title">{{ library.error ? '暂时无法加载媒体' : '这里空空的~' }}</text>
          <text class="state-detail">{{ library.error ? '请稍后重试' : '点击下方导入按钮，添加你的媒体' }}</text>
          <button v-if="library.error" class="retry" @click="library.refresh">重试</button>
        </template>
      </view>
      <view v-else :class="{ 'search-results': library.searching }">
        <view v-if="library.error" class="refresh-error"><text>暂时无法加载媒体</text><button class="retry" @click="library.refresh">重试</button></view>
        <view v-if="library.searching && !library.displayTracks.length && !library.error" class="search-empty" role="status" aria-live="polite">
          <image src="/static/all-media/search-empty.svg" />
          <text class="state-title">无搜索结果</text>
          <text class="state-detail">试试其他关键词吧~</text>
        </view>
        <MediaTrackRow v-for="(track, index) in library.displayTracks" :key="track.id" :track="track" :index="index"
          :searching="library.searching" :active="coversEnabled" :cover="covers[track.id]" :play-disabled="!canPlay" @visibility="setVisible" @play="openTrack" />
      </view>
    </view>
    <template #mini>
      <!-- Existing visual fixture only; no global playback state in this phase. -->
      <view class="mini"><view class="progress"><view /></view><view class="mini-row">
        <image class="mini-cover" src="/static/home-preview/mini.png" mode="aspectFill" />
        <view class="mini-info"><text>Track Title</text><text class="muted">Metadata</text></view>
        <view class="transport"><image v-for="icon in transport" :key="icon" class="transport-icon" :src="'/static/home-preview/' + icon" /></view>
      </view></view>
    </template>
    <template #navigation><BottomNavigation active="home" @navigate="goHome" @import="selectVideos" /></template>
  </MobileShell>
  <ImportFeedbackSheet :visible="importer.visible && pageVisible" :status="importer.status"
    :cancelling="importer.isCancelling" :current="importer.importCurrent"
    :total="importer.importTotal" :items="importer.items" :current-index="importer.currentIndex"
    :progress="importer.progress" @cancel="importer.cancelImport" @dismiss="importer.dismiss" @closed="importer.finishDismiss" />
</template>
<script setup>
import { computed, reactive, toRef, ref } from 'vue'
import { onShow, onHide, onUnload } from '@dcloudio/uni-app'
import MobileShell from '../../components/MobileShell.vue'
import BottomNavigation from '../../components/BottomNavigation.vue'
import MediaTrackRow from '../../components/MediaTrackRow.vue'
import MediaSortMenu from '../../components/MediaSortMenu.vue'
import ImportFeedbackSheet from '../../components/ImportFeedbackSheet.vue'
import { useMediaImport } from '../../composables/useMediaImport.js'
import { useAllMedia } from '../../composables/useAllMedia.js'
import { useAllMediaCovers } from '../../composables/useAllMediaCovers.js'
const pageVisible = ref(true)
const openingPlayer = ref(false)
const library = reactive(useAllMedia())
const importer = reactive(useMediaImport({ feedback: true, onSaved: library.onSaved }))
const canPlay = computed(() => pageVisible.value && !openingPlayer.value && !importer.busy &&
  library.hasLoadedAllTracks && !library.loading && !library.error && library.tracks.length > 0)
// Match Home: the full storage-order snapshot is the queue, never displayTracks.
const openTrack = id => {
  if (!canPlay.value) return
  const queue = library.tracks.slice()
  const currentIndex = queue.findIndex(track => track.id === id)
  if (currentIndex < 0) return
  openingPlayer.value = true
  uni.navigateTo({
    url: '/pages/player/player',
    success: ({ eventChannel }) => eventChannel.emit('openQueue', { tracks: queue, currentIndex }),
    // Keep the lock after success; returning via onShow releases it.
    fail: () => {
      openingPlayer.value = false
      uni.showToast({ title: '暂时无法打开播放器，请重试', icon: 'none' })
    }
  })
}
const playAll = () => openTrack(library.tracks[0]?.id)
const selectVideos = () => { if (!openingPlayer.value && pageVisible.value) importer.selectVideos() }
const coversEnabled = computed(() => library.active && !importer.busy && !library.searching)
const { covers, setVisible } = useAllMediaCovers(toRef(library, 'displayTracks'), coversEnabled)
const transport = ['previous.svg', 'play.svg', 'next.svg', 'queue.svg']
const stateIcon = computed(() => library.loading ? '/static/import-feedback/loader.svg'
  : '/static/home-preview/' + (library.error ? 'alert-circle.svg' : 'images-empty.svg'))
const documentScroll = enabled => {
  // #ifdef H5
  document.documentElement.classList.toggle('hearin-all-media', enabled)
  // #endif
}
onShow(() => { openingPlayer.value = false; pageVisible.value = true; documentScroll(true); void library.show() })
const hide = () => { pageVisible.value = false; documentScroll(false); library.hide() }
onHide(hide)
onUnload(hide)
const goHome = tab => {
  if (importer.busy || openingPlayer.value || !['home', 'space'].includes(tab)) return
  const pages = getCurrentPages()
  if (pages[pages.length - 2]?.route === 'pages/home-preview/home-preview') {
    uni.$emit('hearin:navigateHome', tab)
    uni.navigateBack()
  } else uni.redirectTo({ url: '/pages/home-preview/home-preview?tab=' + tab })
}
const goBack = () => {
  if (importer.busy || openingPlayer.value) return
  if (getCurrentPages().length > 1) uni.navigateBack()
  else goHome('home')
}

</script>
<style>
/* Scope uni-app document scrolling overrides to this visible route. */
html.hearin-all-media, html.hearin-all-media body, html.hearin-all-media #app,
html.hearin-all-media uni-app, html.hearin-all-media uni-page,
html.hearin-all-media uni-page-wrapper, html.hearin-all-media uni-page-body { height: auto; min-height: 100%; overflow: visible; }
html.hearin-all-media { background: #0e1e2b; }
</style>
<style scoped>
.all-media { padding: 10px 10px 20px; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; }
.header { height: 61px; padding: 10px 10px 10px 0; box-sizing: border-box; display: flex; align-items: center; gap: 4px; }
.header-info { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.back { width: 44px; height: 44px; flex: none; margin: 0; padding: 10px; border-radius: 0; background: transparent; display: flex; align-items: center; justify-content: center; }
.back::after { border: 0; }
.back image { width: 24px; height: 24px; transform: rotate(180deg); }
.heading { font-size: 20px; line-height: 24px; color: white; }
.count { color: var(--hearin-muted); font-size: 11px; line-height: 13px; }
.search { height: 44px; margin-top: 10px; border-radius: 10px; background: var(--hearin-surface); padding: 0 12px; display: flex; align-items: center; gap: 12px; color: var(--hearin-muted); font-size: 13px; line-height: 16px; }
.search > image { width: 24px; height: 24px; flex: none; }
.search-input { flex: 1; min-width: 0; height: 44px; font: inherit; color: white; }
.search :deep(.search-placeholder) { color: var(--hearin-muted); }
.clear-search { width: 44px; height: 44px; flex: none; margin: 0 -10px 0 0; padding: 10px; display: flex; align-items: center; justify-content: center; background: transparent; border-radius: 0; }
.clear-search::after { border: 0; }
.clear-search image { width: 24px; height: 24px; }
.searching .header-info { align-self: flex-start; }
.search-results { margin-top: 10px; }
.search-empty { padding-top: 10px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; }
.search-empty > image { width: 45px; height: 45px; }
.action-bar { height: 40px; margin: 20px 10px 16px; display: flex; align-items: center; justify-content: space-between; }
.play-all { width: 106px; height: 40px; border-radius: 12px; background: var(--hearin-accent); display: flex; align-items: center; justify-content: center; gap: 8px; color: black; font-size: 12px; line-height: 14px; }
.play-all image { width: 24px; height: 24px; }
.state { min-height: 300px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center; }
.state-icon { width: 45px; height: 45px; }
.state-title { font-size: 14px; line-height: 17px; }
.state-detail { color: var(--hearin-muted); font-size: 12px; line-height: 14px; }
.retry { margin: 0; padding: 4px 12px; background: transparent; color: var(--hearin-accent); font-size: 12px; line-height: 24px; }
.retry::after { border: 0; }
.refresh-error { display: flex; align-items: center; justify-content: center; color: var(--hearin-muted); font-size: 12px; }
.mini { margin: 0 20px 10px; padding: 10px 0; font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; }
.progress { height: 3px; background: var(--hearin-surface); border-radius: 1.5px; overflow: hidden; }
.progress > view { width: 100px; height: 100%; background: var(--hearin-accent); }
.mini-row { height: 56px; margin-top: 10px; display: flex; align-items: center; }
.mini-cover { width: 48px; height: 48px; border-radius: 6px; flex: none; }
.mini-info { flex: 1; min-width: 0; padding: 10px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; font-size: 11px; line-height: 13px; }
.mini-info text { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.muted { color: var(--hearin-muted); }
.transport { width: 53%; display: flex; align-items: center; justify-content: flex-start; column-gap: min(6.36vw, calc((100% - 96px) / 3), 25px); }
.transport-icon:last-child { margin-left: auto; }
.transport-icon { width: 24px; height: 24px; flex: none; }
.spinning { animation: spin 1.2s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinning { animation: none; } }
</style>
