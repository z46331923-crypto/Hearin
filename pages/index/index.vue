<template>
  <view class="page">
    <button :disabled="isImporting" @click="selectVideos">导入视频</button>

    <view v-if="tracks.length === 0" class="empty">
      暂无视频
    </view>

    <view
      v-for="(track, index) in tracks"
      :key="track.id"
      class="track-item"
      @click="openPlayer(index)"
    >
      <text class="track-title">{{ track.title }}</text>
      <button class="rename-button" :disabled="isImporting" :aria-label="`重命名 ${track.title}`" @click.stop="renameTrack(track)">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m16 3 5 5L8 21H3v-5L16 3Zm-3 3 5 5" />
        </svg>
      </button>
      <button class="delete-button" :disabled="isImporting" :aria-label="`删除 ${track.title}`" @click.stop="confirmDelete(track)">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
        </svg>
      </button>
    </view>

    <view v-if="isImporting" class="import-overlay" @click.stop @touchmove.prevent>
      <view class="import-modal" role="dialog" aria-modal="true" aria-labelledby="import-title" @click.stop>
        <text id="import-title" class="import-title">正在导入视频</text>
        <text class="import-detail">{{ importCurrent }} / {{ importTotal }}</text>
        <text class="import-file">{{ importFileName }}</text>
        <text class="import-stage">{{ importStage }}</text>
        <button class="cancel-import-button" :disabled="isCancelling" @click="cancelImport">
          {{ isCancelling ? '正在取消…' : '取消导入' }}
        </button>
      </view>
    </view>

  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getTracks, saveTrack, deleteTrack, updateTrackTitle } from '../../services/trackStorage.js'
import { readDuration } from '../../services/mediaMetadata.js'
import { extractAudio } from '../../services/audioExtraction.js'

const tracks = ref([])
const isImporting = ref(false)
const isCancelling = ref(false)
const importCurrent = ref(0)
const importTotal = ref(0)
const importFileName = ref('')
const importStage = ref('')
const pendingDeletes = new Set()
const pendingRenames = new Set()
let importAbortController = null

const isAbortError = (error) => error?.name === 'AbortError'

const isQuotaExceededError = (error) => {
  let current = error
  const visited = new Set()
  while (current && !visited.has(current)) {
    if (current.name === 'QuotaExceededError') return true
    visited.add(current)
    current = current.cause
  }
  return false
}

const resetImportState = () => {
  isImporting.value = false
  isCancelling.value = false
  importCurrent.value = 0
  importTotal.value = 0
  importFileName.value = ''
  importStage.value = ''
  importAbortController = null
}

const cancelImport = () => {
  if (!isImporting.value || isCancelling.value) return
  isCancelling.value = true
  importStage.value = '正在取消导入'
  importAbortController?.abort()
}

const renameTrack = async (track) => {
  if (isImporting.value) return
  if (pendingRenames.has(track.id) || pendingDeletes.has(track.id)) return
  pendingRenames.add(track.id)
  try {
    const result = await uni.showModal({
      title: '重命名 Track',
      editable: true,
      content: track.title,
      placeholderText: '请输入新名称',
      confirmText: '保存',
      cancelText: '取消'
    })
    if (!result.confirm) return
    const title = (result.content || '').trim()
    if (!title) {
      uni.showToast({ title: '名称不能为空', icon: 'none' })
      return
    }
    if (title === track.title) return
    const updatedTrack = await updateTrackTitle(track.id, title)
    tracks.value = tracks.value.map((item) => item.id === track.id ? updatedTrack : item)
  } catch (error) {
    console.error(`重命名「${track.title}」失败：`, error)
    uni.showToast({ title: '重命名失败，请重试', icon: 'none' })
  } finally {
    pendingRenames.delete(track.id)
  }
}

const confirmDelete = async (track) => {
  if (isImporting.value) return
  if (pendingDeletes.has(track.id) || pendingRenames.has(track.id)) return
  pendingDeletes.add(track.id)
  try {
    const result = await uni.showModal({
      title: '删除 Track',
      content: `确定删除「${track.title}」及 Hearin 中保存的媒体吗？不会删除原始文件。`,
      confirmText: '删除',
      cancelText: '取消'
    })
    if (!result.confirm) return
    await deleteTrack(track)
    // 两个 Store 的删除事务成功提交后，才更新页面。
    tracks.value = tracks.value.filter((item) => item.id !== track.id)
  } catch (error) {
    console.error(`删除「${track.title}」失败：`, error)
    uni.showToast({ title: '删除失败，请重试', icon: 'none' })
  } finally {
    pendingDeletes.delete(track.id)
  }
}

let restorePromise
onLoad(() => {
  restorePromise = getTracks().then((savedTracks) => {
    tracks.value = savedTracks
  }).catch((error) => {
    console.error('无法恢复本地 Track 列表：', error)
  })
})

// 只传递元数据队列，播放器按需从数据库读取媒体。
const openPlayer = (index) => {
  if (isImporting.value) {
    uni.showToast({ title: '正在导入视频，请稍候', icon: 'none' })
    return
  }
  const queue = tracks.value.slice()
  uni.navigateTo({
    url: '/pages/player/player',
    success: ({ eventChannel }) => {
      eventChannel.emit('openQueue', { tracks: queue, currentIndex: index })
    },
    fail: (error) => {
      console.error('无法打开播放器页面：', error)
    }
  })
}

const selectVideos = () => {
  if (isImporting.value) {
    uni.showToast({ title: '正在导入视频，请稍候', icon: 'none' })
    return
  }
  const input = document.createElement('input')

  input.type = 'file'
  input.accept = 'video/*'
  input.multiple = true

  input.onchange = async (event) => {
    const files = Array.from(event.target.files || [])
    input.onchange = null
    if (!files.length) return

    const controller = new AbortController()
    importAbortController = controller
    isImporting.value = true
    isCancelling.value = false
    importCurrent.value = 1
    importTotal.value = files.length
    importFileName.value = files[0].name
    importStage.value = '正在读取视频信息'

    const results = {
      complete: 0,
      originalOnly: 0,
      failed: 0,
      quotaExceeded: 0
    }

    try {
      // 避免启动恢复的结果覆盖刚导入的数据。
      await restorePromise
      // 同一批文件逐个提取，避免多个 FFmpeg Worker 同时占用大量内存。
      for (let index = 0; index < files.length; index += 1) {
        if (controller.signal.aborted) break

        const file = files[index]
        importCurrent.value = index + 1
        importFileName.value = file.name
        importStage.value = '正在读取视频信息'

        let duration
        try {
          duration = await readDuration(file)
        } catch (error) {
          if (controller.signal.aborted) break
          console.error(`无法读取「${file.name}」的媒体信息，未导入：`, error)
          results.failed += 1
          continue
        }
        if (controller.signal.aborted) break

        let audioBlob = null
        try {
          const extraction = await extractAudio(file, {
            signal: controller.signal,
            onStatus: (status) => {
              if (controller.signal.aborted) return
              importStage.value = status === 'loading'
                ? '正在加载音频提取引擎'
                : '正在提取音频'
            }
          })
          audioBlob = extraction.blob
        } catch (error) {
          if (isAbortError(error) || controller.signal.aborted) break
          console.error(`「${file.name}」音频提取失败，将保存原视频：`, error)
        }
        if (controller.signal.aborted) break

        const track = {
          id: crypto.randomUUID(),
          title: file.name,
          originalFileName: file.name,
          mediaType: file.type,
          duration,
          createdAt: Date.now(),
          mediaId: crypto.randomUUID(),
          ...(audioBlob ? {
            audioMediaId: crypto.randomUUID(),
            audioMediaType: audioBlob.type
          } : {})
        }

        importStage.value = '正在保存文件'
        try {
          // 保存开始后不再用 AbortSignal 干预，等待 IndexedDB 事务提交或回滚。
          await saveTrack(track, file, audioBlob)
          tracks.value.push(track)
          if (audioBlob) results.complete += 1
          else results.originalOnly += 1
        } catch (error) {
          console.error(`保存「${file.name}」到本地数据库失败，未加入列表：`, error)
          results.failed += 1
          if (isQuotaExceededError(error)) results.quotaExceeded += 1
        }

        // 用户可能在 IndexedDB 事务执行期间点击取消；事务完成后再停止。
        if (controller.signal.aborted) break
      }
    } catch (error) {
      console.error('批量导入发生未预期错误：', error)
      if (!controller.signal.aborted) results.failed += 1
    } finally {
      const successCount = results.complete + results.originalOnly
      const wasCancelled = controller.signal.aborted
      const resultPrefix = wasCancelled ? '已取消导入' : '导入完成'
      let resultText

      if (!wasCancelled && files.length === 1) {
        if (results.complete === 1) resultText = '导入成功'
        else if (results.originalOnly === 1) resultText = '导入成功，音频提取失败，将使用原视频播放'
        else resultText = '导入失败'
      } else {
        resultText = `${resultPrefix}：${successCount} 个成功，${results.failed} 个失败`
        if (results.originalOnly > 0) {
          resultText += `，${results.originalOnly} 个将使用原视频播放`
        }
      }
      if (results.quotaExceeded > 0) {
        resultText += '；浏览器存储空间不足，请清理空间后重试'
      }

      resetImportState()
      uni.showToast({ title: resultText, icon: 'none', duration: 3500 })
    }
  }

  input.click()
}
</script>

<style>
.page {
  padding: 20px;
}

.empty {
  margin-top: 20px;
}

.track-item {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.track-title {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.delete-button,
.rename-button {
  width: 40px;
  height: 40px;
  padding: 0;
  margin: 0;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.import-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.45);
}

.import-modal {
  width: min(360px, 100%);
  padding: 24px;
  box-sizing: border-box;
  border-radius: 8px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.import-title {
  font-size: 18px;
  font-weight: 600;
}

.import-detail,
.import-file,
.import-stage {
  overflow-wrap: anywhere;
}

.cancel-import-button {
  margin-top: 6px;
}
</style>
