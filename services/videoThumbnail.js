export const readVideoThumbnail = (file, signal) => new Promise(resolve => {
  if (signal.aborted) return resolve(null)
  const video = document.createElement('video')
  const source = URL.createObjectURL(file)
  let settled = false
  let drawing = false
  const finish = thumbnail => {
    if (settled) {
      if (thumbnail) URL.revokeObjectURL(thumbnail)
      return
    }
    settled = true
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
    video.onloadeddata = null
    video.onseeked = null
    video.onerror = null
    video.removeAttribute('src')
    video.load()
    URL.revokeObjectURL(source)
    resolve(thumbnail)
  }
  const abort = () => finish(null)
  const draw = () => {
    if (settled || drawing || video.readyState < 2) return
    drawing = true
    try {
      const canvas = document.createElement('canvas')
      const ratio = Math.min(1, 504 / Math.max(video.videoWidth, video.videoHeight))
      canvas.width = Math.max(1, Math.round(video.videoWidth * ratio))
      canvas.height = Math.max(1, Math.round(video.videoHeight * ratio))
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
      canvas.toBlob(blob => finish(!signal.aborted && blob ? URL.createObjectURL(blob) : null), 'image/jpeg', 0.9)
    } catch {
      finish(null)
    }
  }
  const timer = setTimeout(() => finish(null), 8000)
  signal.addEventListener('abort', abort, { once: true })
  video.muted = true
  video.playsInline = true
  video.preload = 'auto'
  video.onloadeddata = draw
  video.onseeked = draw
  video.onerror = () => finish(null)
  video.src = source
  video.load()
})
