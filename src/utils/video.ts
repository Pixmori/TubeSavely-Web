import type { VideoCreate, VideoFormat } from '../types/video'

const DIRECT_VIDEO_EXTS = new Set(['mp4', 'mov', 'm4v', 'webm', 'm3u8', 'flv', 'mkv', 'avi', 'ts'])
const DIRECT_AUDIO_EXTS = new Set(['mp3', 'm4a', 'aac', 'wav', 'flac', 'ogg', 'opus', 'wma'])

export function buildDirectMediaInfo(rawUrl: string): VideoCreate | null {
  let parsed: URL
  try {
    parsed = new URL(rawUrl.trim())
  } catch {
    return null
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null

  const path = parsed.pathname.toLowerCase()
  const dotIdx = path.lastIndexOf('.')
  if (dotIdx < 0 || dotIdx >= path.length - 1) return null
  const ext = path.substring(dotIdx + 1)
  const isVideo = DIRECT_VIDEO_EXTS.has(ext)
  const isAudio = DIRECT_AUDIO_EXTS.has(ext)
  if (!isVideo && !isAudio) return null

  const rawSegment = parsed.pathname.split('/').filter(Boolean).pop() || ''
  let title = rawSegment
  try {
    title = decodeURIComponent(rawSegment)
  } catch { /* keep raw segment */ }
  title = title.replace(/\.[^.]+$/, '')
  if (!title) title = `Media_${Date.now()}`

  const normalizedExt = ext === 'm3u8' ? 'mp4' : ext
  const directFormat: VideoFormat = {
    format_id: isAudio ? 'bestaudio' : 'best',
    ext: normalizedExt,
    quality: isAudio ? 'Audio' : 'Original',
    label: isAudio ? `Audio ${normalizedExt.toUpperCase()}` : `Original ${normalizedExt.toUpperCase()}`,
    url: parsed.toString(),
    vcodec: isAudio ? 'none' : undefined,
    acodec: isAudio ? ext : undefined,
  }

  return {
    url: parsed.toString(),
    title,
    duration: '',
    thumbnail: '',
    platform: 'DirectLink',
    video_id: String(Date.now()),
    formats: [directFormat],
  }
}

function codecFamily(codec?: string): string {
  if (!codec || codec === 'none') return 'none'
  const value = codec.toLowerCase()
  if (value.includes('av01') || value.includes('av1')) return 'av1'
  if (value.includes('vp9')) return 'vp9'
  if (value.includes('hvc1') || value.includes('hev1') || value.includes('hevc') || value.includes('h265')) return 'hevc'
  if (value.includes('avc1') || value.includes('h264')) return 'h264'
  if (value.includes('opus')) return 'opus'
  if (value.includes('mp4a') || value.includes('aac')) return 'aac'
  return value.split(/[.\s-]/)[0]
}

function dynamicRange(format: VideoFormat): string {
  const value = (format.dynamic_range || format.format_note || '').toLowerCase()
  if (/hdr|hlg|pq/.test(value)) return 'hdr'
  return 'sdr'
}

function displayResolution(format: VideoFormat): number | undefined {
  if (format.width && format.height) return Math.min(format.width, format.height)
  return format.height || format.width
}

function userVisibleKey(format: VideoFormat): string {
  const resolution = displayResolution(format) || 0
  const fps = format.fps ? Math.round(format.fps) : 0
  const videoCodec = codecFamily(format.vcodec)
  const audioCodec = codecFamily(format.acodec)
  const hasAudio = audioCodec !== 'none'
  return JSON.stringify([
    resolution,
    fps,
    videoCodec,
    dynamicRange(format),
    hasAudio,
    format.ext.toLowerCase(),
  ])
}

function preferenceScore(format: VideoFormat): number {
  let score = 0
  if (format.ext.toLowerCase() === 'mp4') score += 100
  if (codecFamily(format.acodec) !== 'none') score += 40
  if (format.filesize) score += 10
  if (format.tbr) score += Math.min(format.tbr / 1000, 20)
  return score
}

function formatLabel(format: VideoFormat): string {
  const resolution = displayResolution(format)
  const parts = [resolution ? `${resolution}p` : 'Original']
  if (format.fps && format.fps >= 50) parts.push(`${Math.round(format.fps)}fps`)
  if (dynamicRange(format) === 'hdr') parts.push('HDR')
  const codec = codecFamily(format.vcodec)
  if (codec !== 'none' && codec !== 'h264') parts.push(codec.toUpperCase())
  parts.push(format.ext.toUpperCase())
  if ((format.format_note || '').includes('试看')) parts.push('Preview')
  return parts.join(' ')
}

export function normalizeFormats(formats: VideoFormat[]): VideoFormat[] {
  const preferred = new Map<string, VideoFormat>()

  for (const format of formats) {
    if (!format.url) continue

    const key = (format.width || format.height || format.fps || format.tbr || format.vcodec || format.acodec)
      ? userVisibleKey(format)
      : format.url

    const current = preferred.get(key)
    if (!current || preferenceScore(format) > preferenceScore(current)) {
      preferred.set(key, format)
    }
  }

  return [...preferred.values()]
    .map(format => ({ ...format, id: format.format_id, label: formatLabel(format) }))
    .sort((a, b) => {
      const resolutionDiff = (displayResolution(b) || 0) - (displayResolution(a) || 0)
      if (resolutionDiff) return resolutionDiff
      const fpsDiff = (b.fps || 0) - (a.fps || 0)
      if (fpsDiff) return fpsDiff
      if (dynamicRange(a) !== dynamicRange(b)) return dynamicRange(a) === 'hdr' ? -1 : 1
      return preferenceScore(b) - preferenceScore(a)
    })
}

export function deduplicateFormatsForMode(
  formats: VideoFormat[],
  mode: 'auto' | 'audio' | 'mute',
): VideoFormat[] {
  const preferred = new Map<string, VideoFormat>()

  for (const format of formats) {
    const resolution = displayResolution(format) || 0
    const fps = format.fps ? Math.round(format.fps) : 0
    const key = JSON.stringify([
      resolution,
      fps,
      codecFamily(format.vcodec),
      dynamicRange(format),
      format.ext.toLowerCase(),
    ])

    const current = preferred.get(key)
    if (!current) {
      preferred.set(key, format)
      continue
    }

    const currentHasAudio = codecFamily(current.acodec) !== 'none'
    const candidateHasAudio = codecFamily(format.acodec) !== 'none'
    if (mode === 'auto' && candidateHasAudio !== currentHasAudio) {
      if (candidateHasAudio) preferred.set(key, format)
      continue
    }

    if (preferenceScore(format) > preferenceScore(current)) {
      preferred.set(key, format)
    }
  }

  return [...preferred.values()]
}

export function createTimedAbortSignal(parent: AbortSignal, ms: number): {
  signal: AbortSignal
  cleanup: () => void
} {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.any === 'function' && typeof AbortSignal.timeout === 'function') {
    return {
      signal: AbortSignal.any([parent, AbortSignal.timeout(ms)]),
      cleanup: () => {},
    }
  }

  const controller = new AbortController()
  const onParentAbort = () => controller.abort(parent.reason)
  if (parent.aborted) {
    controller.abort(parent.reason)
    return { signal: controller.signal, cleanup: () => {} }
  }
  parent.addEventListener('abort', onParentAbort, { once: true })
  const timer = setTimeout(() => {
    controller.abort(new DOMException('The operation timed out.', 'TimeoutError'))
  }, ms)
  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer)
      parent.removeEventListener('abort', onParentAbort)
    },
  }
}

export async function requireMediaBlob(blob: Blob): Promise<Blob> {
  if (/json|text\/|html/i.test(blob.type)) {
    let message = 'The server did not return a media file.'
    try {
      const data = JSON.parse(await blob.text())
      message = data.msg || data.detail || data.message || message
    } catch { /* Keep the readable fallback for HTML/text errors. */ }
    throw new Error(message)
  }
  if (!blob.size) throw new Error('The downloaded file is empty.')
  return blob
}

export async function downloadHlsInBrowser(
  m3u8Url: string,
  signal: AbortSignal,
  onProgress?: (progress: number, loaded: number) => void,
): Promise<{ blob: Blob; ext: 'mp4' | 'ts' }> {
  const fetchText = async (url: string) => {
    const resp = await fetch(url, { signal, referrerPolicy: 'no-referrer' })
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    return resp.text()
  }

  let playlistUrl = m3u8Url
  let text = await fetchText(playlistUrl)
  if (!text.includes('#EXTM3U')) {
    throw new Error('Not a valid M3U8 playlist')
  }

  // Master playlist -> pick highest bandwidth variant
  if (text.includes('#EXT-X-STREAM-INF')) {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
    let bestUrl = ''
    let bestBandwidth = -1
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (line.startsWith('#EXT-X-STREAM-INF')) {
        const bwMatch = line.match(/BANDWIDTH=(\d+)/i)
        const bw = bwMatch ? Number(bwMatch[1]) : 0
        const nextLine = lines[i + 1]
        if (nextLine && !nextLine.startsWith('#') && bw >= bestBandwidth) {
          bestBandwidth = bw
          bestUrl = new URL(nextLine, playlistUrl).toString()
        }
      }
    }
    if (!bestUrl) throw new Error('No playable HLS variant found')
    playlistUrl = bestUrl
    text = await fetchText(playlistUrl)
  }

  // Encrypted HLS cannot be concatenated raw in browser; fall back to server
  const keyMatch = text.match(/#EXT-X-KEY:[^\r\n]*METHOD=([^,\r\n]+)/i)
  if (keyMatch && keyMatch[1].toUpperCase() !== 'NONE') {
    throw new Error('Encrypted HLS requires server-side decryption')
  }

  const segmentUrls: string[] = []
  let isFmp4 = false
  let totalDurationSec = 0
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) continue
    if (line.startsWith('#EXTINF:')) {
      const dur = parseFloat(line.slice(8).split(',')[0])
      if (Number.isFinite(dur) && dur > 0) totalDurationSec += dur
      continue
    }
    if (line.startsWith('#EXT-X-MAP:')) {
      const uriMatch = line.match(/URI="([^"]+)"/i)
      if (uriMatch) {
        isFmp4 = true
        segmentUrls.push(new URL(uriMatch[1], playlistUrl).toString())
      }
      continue
    }
    if (line.startsWith('#')) continue
    segmentUrls.push(new URL(line, playlistUrl).toString())
  }

  if (!segmentUrls.length) {
    throw new Error('No HLS segments found')
  }

  const parts: ArrayBuffer[] = new Array(segmentUrls.length)
  let completed = 0
  let loaded = 0
  let nextIdx = 0

  const worker = async () => {
    for (;;) {
      const idx = nextIdx++
      if (idx >= segmentUrls.length) return
      const resp = await fetch(segmentUrls[idx], { signal, referrerPolicy: 'no-referrer' })
      if (!resp.ok) throw new Error(`Segment HTTP ${resp.status}`)
      const buf = await resp.arrayBuffer()
      parts[idx] = buf
      completed += 1
      loaded += buf.byteLength
      if (onProgress) {
        const progress = Math.min(99, Math.round((completed * 100) / segmentUrls.length))
        onProgress(progress, loaded)
      }
    }
  }

  const concurrency = Math.min(6, segmentUrls.length)
  await Promise.all(Array.from({ length: concurrency }, worker))

  if (isFmp4) {
    const blob = new Blob(parts, { type: 'video/mp4' })
    if (!blob.size) throw new Error('The downloaded file is empty.')
    return { blob, ext: 'mp4' }
  }

  // Remux MPEG-TS segments into standard MP4 in-browser via mux.js
  try {
    const muxModule = await import('mux.js')
    const muxjs = (muxModule.default || muxModule) as {
      mp4: {
        Transmuxer: new (opts?: { keepOriginalTimestamps?: boolean }) => {
          on(event: 'data', cb: (seg: { initSegment: Uint8Array; data: Uint8Array }) => void): void
          push(data: Uint8Array): void
          flush(): void
        }
      }
    }
    const transmuxer = new muxjs.mp4.Transmuxer({ keepOriginalTimestamps: true })
    const mp4Chunks: Uint8Array<ArrayBuffer>[] = []
    let initEmitted = false
    transmuxer.on('data', (segment) => {
      if (!initEmitted && segment.initSegment?.byteLength) {
        const initBuf = new Uint8Array(segment.initSegment)
        if (totalDurationSec > 0) {
          patchMp4Duration(initBuf, totalDurationSec)
        }
        mp4Chunks.push(initBuf)
        initEmitted = true
      }
      if (segment.data?.byteLength) {
        mp4Chunks.push(new Uint8Array(segment.data))
      }
    })
    for (const part of parts) {
      transmuxer.push(new Uint8Array(part))
      transmuxer.flush()
    }
    if (mp4Chunks.length > 0) {
      const mp4Blob = new Blob(mp4Chunks, { type: 'video/mp4' })
      if (mp4Blob.size > 0) {
        parts.length = 0
        return { blob: mp4Blob, ext: 'mp4' }
      }
    }
  } catch (err) {
    console.warn('[HLS] mux.js remux failed, falling back to .ts:', err)
  }

  const blob = new Blob(parts, { type: 'video/mp2t' })
  if (!blob.size) throw new Error('The downloaded file is empty.')
  return { blob, ext: 'ts' }
}

function patchMp4Duration(initBuf: Uint8Array, durationSec: number): void {
  const dv = new DataView(initBuf.buffer, initBuf.byteOffset, initBuf.byteLength)
  let mvhdTimescale = 90000
  for (let i = 0; i <= initBuf.length - 8; i++) {
    const tag = String.fromCharCode(
      initBuf[i + 4],
      initBuf[i + 5],
      initBuf[i + 6],
      initBuf[i + 7],
    )
    if (tag === 'mvhd' && initBuf[i + 8] === 0 && i + 28 <= initBuf.length) {
      const ts = dv.getUint32(i + 20)
      if (ts > 0) mvhdTimescale = ts
      dv.setUint32(i + 24, Math.round(durationSec * mvhdTimescale))
    } else if (tag === 'tkhd' && initBuf[i + 8] === 0 && i + 32 <= initBuf.length) {
      dv.setUint32(i + 28, Math.round(durationSec * mvhdTimescale))
    } else if (tag === 'mehd' && initBuf[i + 8] === 0 && i + 16 <= initBuf.length) {
      dv.setUint32(i + 12, Math.round(durationSec * mvhdTimescale))
    }
  }
}
