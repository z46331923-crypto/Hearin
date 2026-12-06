import { ref, computed } from 'vue'
import { readDuration } from '../services/mediaMetadata.js'
import { extractAudio } from '../services/audioExtraction.js'
import { saveTrack } from '../services/trackStorage.js'
import { readVideoThumbnail } from '../services/videoThumbnail.js'

// A single task prevents concurrent batches from the two H5 entry points.
const isImporting = ref(false)
const isCancelling = ref(false)
const importCurrent = ref(0)
const importTotal = ref(0)
const importFileName = ref('')
const importStage = ref('')
const currentIndex = ref(0)
const progress = ref(0)
const items = ref([])
const status = ref('idle')
const visible = ref(false)
const closing = ref(false)
let importAbortController
let thumbnailController
let closeTimer
let selecting = false
const isAbortError = error => error?.name === 'AbortError'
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


const releasePreviews = () => {
  thumbnailController?.abort()
  items.value.forEach(item => { if (item.thumbnail) URL.revokeObjectURL(item.thumbnail) })
  items.value = []
}
const finishDismiss = () => {
  if (isImporting.value) return
  clearTimeout(closeTimer)
  visible.value = false
  closing.value = false
  status.value = 'idle'
  releasePreviews()
}
const dismiss = () => {
  if (isImporting.value || closing.value) return
  clearTimeout(closeTimer)
  if (!visible.value) return finishDismiss()
  closing.value = true
  visible.value = false
  // after-leave normally finishes cleanup; keep a fallback if the route unmounts.
  closeTimer = setTimeout(finishDismiss, 400)
}
const cancelImport = () => {
  if (!isImporting.value || isCancelling.value) return
  isCancelling.value = true
  importStage.value = '正在取消导入'
  importAbortController?.abort()
}
const preparePreviews = async (files, signal) => {
  for (let index = 0; index < files.length; index += 1) {
    if (signal.aborted) return
    const thumbnail = await readVideoThumbnail(files[index], signal)
    if (signal.aborted) {
      if (thumbnail) URL.revokeObjectURL(thumbnail)
      return
    }
    if (items.value[index]) items.value[index].thumbnail = thumbnail
  }
}
const runImport = async (files, { onSaved, beforeImport, feedback = false } = {}) => {
  if (isImporting.value || visible.value || closing.value || !files.length) return
  const controller = new AbortController()
  importAbortController = controller
  thumbnailController = new AbortController()
  isImporting.value = true
  isCancelling.value = false
  importCurrent.value = 1
  importTotal.value = files.length
  importFileName.value = files[0].name
  importStage.value = '正在读取视频信息'
  currentIndex.value = 0
  progress.value = 0
  items.value = files.map((file, index) => ({ id: index, name: file.name, thumbnail: null }))
  status.value = 'loading'
  visible.value = feedback
  if (feedback) void preparePreviews(files, thumbnailController.signal)
  const results = {
    complete: 0,
    originalOnly: 0,
    failed: 0,
    quotaExceeded: 0
  }

  try {
    // 避免启动恢复的结果覆盖刚导入的数据。
    await beforeImport?.()
    // 同一批文件逐个提取，避免多个 FFmpeg Worker 同时占用大量内存。
    for (let index = 0; index < files.length; index += 1) {
      if (controller.signal.aborted) break

      const file = files[index]
      currentIndex.value = index
      progress.value = 0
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

      progress.value = 15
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

      progress.value = 85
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
        onSaved?.(track)
        progress.value = 100
        if (feedback) await new Promise(resolve => setTimeout(resolve, 300))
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


    isImporting.value = false
    isCancelling.value = false
    importAbortController = null
    const allComplete = !wasCancelled && results.complete === files.length
    status.value = wasCancelled ? 'cancelled'
      : allComplete ? 'success'
      : successCount > 0 ? 'partial-failure' : 'failure'
    if (feedback && allComplete) {
      closeTimer = setTimeout(dismiss, 2500)
    } else {
      dismiss()
      uni.showToast({ title: resultText, icon: 'none', duration: 3500 })
    }
  }
}
export const useMediaImport = (options = {}) => {
  const selectVideos = () => {
    if (selecting || isImporting.value || visible.value || closing.value) return
    selecting = true
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'video/*'
    input.multiple = true
    input.hidden = true
    document.body.appendChild(input)
    // Safari may regain focus while Photos is still preparing large/cloud assets.
    // Keep the input attached until change/cancel supplies an actual result.
    const cleanup = () => {
      selecting = false
      input.remove()
    }
    input.oncancel = cleanup
    input.onchange = () => {
      const files = Array.from(input.files || [])
      cleanup()
      if (files.length) void runImport(files, options)
    }
    try {
      input.click()
    } catch (error) {
      cleanup()
      throw error
    }
  }
  return { selectVideos, cancelImport, dismiss, finishDismiss, isImporting, isCancelling,
    importCurrent, importTotal, importFileName, importStage, currentIndex,
    progress, items, status, visible,
    busy: computed(() => isImporting.value || visible.value || closing.value) }
}
