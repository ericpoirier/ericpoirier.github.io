type Colour = readonly [number, number, number]

// An 8 by 8 ordered dithering matrix.
const BAYER = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(value => (value + 0.5) / 64)
const LIGHT: Colour = [201, 208, 218]
const DARK: Colour = [23, 27, 32]

/** Draws a post's cover. The title is the seed, so every post gets its own artwork. */
export function paintCover(canvas: HTMLCanvasElement, title: string, cell: number) {
  const box = canvas.getBoundingClientRect()
  const context = canvas.getContext('2d')
  if (!box.width || !context) return

  let seed = 2166136261
  for (const letter of title) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619)
  const random = () => {
    seed = Math.imul(seed ^ seed >>> 15, 2246822519)
    seed ^= seed >>> 13
    return (seed >>> 0) / 4294967296
  }

  const width = Math.max(8, Math.round(box.width / cell))
  const height = Math.max(8, Math.round(box.height / cell))
  const waves = [0, 1, 2].map(() => [random() * width, random() * height, 0.14 + random() * 0.22, random() * 6.3] as const)

  canvas.width = width
  canvas.height = height
  const image = context.createImageData(width, height)
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      let value = 0
      for (const [cx, cy, frequency, phase] of waves) value += Math.cos(Math.hypot(x - cx, y - cy) * frequency - phase)
      image.data.set([...(0.5 + value * 0.3 > BAYER[(y & 7) * 8 + (x & 7)]! ? LIGHT : DARK), 255], i)
    }
  }
  context.putImageData(image, 0, 0)
}
