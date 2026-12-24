type EnhanceOptions = {
  contrast?: number
  brightness?: number
  sharpen?: number
}

function clampByte(v: number) {
  return v < 0 ? 0 : v > 255 ? 255 : v
}

function convolveRGBA(
  src: Uint8ClampedArray,
  width: number,
  height: number,
  kernel: number[],
  divisor: number,
  bias = 0,
) {
  const out = new Uint8ClampedArray(src.length)
  const k = kernel
  const kSide = Math.sqrt(k.length) | 0
  const kHalf = (kSide / 2) | 0

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0
      let g = 0
      let b = 0
      const a = src[(y * width + x) * 4 + 3]

      for (let ky = 0; ky < kSide; ky++) {
        for (let kx = 0; kx < kSide; kx++) {
          const ix = Math.min(width - 1, Math.max(0, x + kx - kHalf))
          const iy = Math.min(height - 1, Math.max(0, y + ky - kHalf))
          const idx = (iy * width + ix) * 4
          const kval = k[ky * kSide + kx]
          r += src[idx] * kval
          g += src[idx + 1] * kval
          b += src[idx + 2] * kval
        }
      }

      const o = (y * width + x) * 4
      out[o] = clampByte(r / divisor + bias)
      out[o + 1] = clampByte(g / divisor + bias)
      out[o + 2] = clampByte(b / divisor + bias)
      out[o + 3] = a
    }
  }

  return out
}

function adjustContrastBrightness(
  src: Uint8ClampedArray,
  contrast: number,
  brightness: number,
) {
  const out = new Uint8ClampedArray(src.length)
  // contrast: 1 = neutral; brightness: 1 = neutral
  const c = contrast
  const b = (brightness - 1) * 255
  for (let i = 0; i < src.length; i += 4) {
    out[i] = clampByte((src[i] - 128) * c + 128 + b)
    out[i + 1] = clampByte((src[i + 1] - 128) * c + 128 + b)
    out[i + 2] = clampByte((src[i + 2] - 128) * c + 128 + b)
    out[i + 3] = src[i + 3]
  }
  return out
}

export async function enhanceImageToDataUrl(
  image: HTMLImageElement,
  opts: EnhanceOptions = {},
) {
  const contrast = opts.contrast ?? 1.22
  const brightness = opts.brightness ?? 1.03
  const sharpen = opts.sharpen ?? 1

  const width = Math.max(1, Math.round(image.naturalWidth))
  const height = Math.max(1, Math.round(image.naturalHeight))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas not supported')

  ctx.drawImage(image, 0, 0, width, height)
  const imgData = ctx.getImageData(0, 0, width, height)

  let pixels = adjustContrastBrightness(imgData.data, contrast, brightness)

  if (sharpen > 0) {
    const s = Math.max(0, Math.min(2, sharpen))
    const kernel = [0, -1, 0, -1, 5 + s, -1, 0, -1, 0]
    pixels = convolveRGBA(pixels, width, height, kernel, 1)
  }

  const out = new ImageData(pixels, width, height)
  ctx.putImageData(out, 0, 0)

  return canvas.toDataURL('image/png')
}

