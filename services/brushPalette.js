// Match the approved comparison: last 8% of the cropped image, eight vertical
// regions, 10% trimmed channel means, then one neighbouring-region smoothing pass.
// This returns colours only; no image pixels are mirrored or extended.
export const chooseBrushColors = (pixels, width, height) => {
  const bands = []
  const startX = width - Math.max(1, Math.floor(width * .08))
  for (let band = 0; band < 8; band += 1) {
    const channels = [[], [], []]
    const startY = Math.floor(band * height / 8)
    const endY = Math.floor((band + 1) * height / 8)
    for (let y = startY; y < endY; y += 1) {
      for (let x = startX; x < width; x += 1) {
        const offset = (y * width + x) * 4
        if (pixels[offset + 3] < 128) continue
        for (let channel = 0; channel < 3; channel += 1) {
          channels[channel].push(pixels[offset + channel])
        }
      }
    }
    bands.push(channels.map(values => {
      if (!values.length) return 0
      values.sort((a, b) => a - b)
      const trim = Math.floor(values.length * .1)
      const kept = values.slice(trim, values.length - trim)
      return Math.round(kept.reduce((sum, value) => sum + value, 0) / kept.length)
    }))
  }
  return bands.map((rgb, index) => '#' + rgb.map((channel, c) => Math.round(
    ((bands[index - 1] || rgb)[c] + channel * 2 + (bands[index + 1] || rgb)[c]) / 4
  ).toString(16).padStart(2, '0')).join(''))
}

export const readBrushPalette = (url, signal) => new Promise(resolve => {
  if (signal.aborted) return resolve(null)
  const image = new Image()
  let settled = false
  const finish = color => {
    if (settled) return
    settled = true
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
    image.onload = image.onerror = null
    image.removeAttribute('src')
    resolve(color)
  }
  const abort = () => finish(null)
  const timer = setTimeout(abort, 8000)
  signal.addEventListener('abort', abort, { once: true })
  image.onload = () => {
    try {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 256
      const context = canvas.getContext('2d', { willReadFrequently: true })
      // Match the original artwork's centered crop before sampling its edge.
      const ratio = 63.6992 / 64.6
      const width = Math.min(image.naturalWidth, image.naturalHeight * ratio)
      const height = width / ratio
      context.drawImage(image, (image.naturalWidth - width) / 2,
        (image.naturalHeight - height) / 2, width, height, 0, 0, 256, 256)
      finish(chooseBrushColors(context.getImageData(0, 0, 256, 256).data, 256, 256))
    } catch { finish(null) }
  }
  image.onerror = abort
  image.src = url
})
