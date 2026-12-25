import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useApi } from '../composables/useApi'
import { createVideoService } from '../services/video'
import { useToastStore } from './toast'
import type { VideoFormat, VideoCreate, VideoStatus } from '../types/video'
import { getErrorMessage } from '../utils/error'
import { useUserStore } from './user'
import { buildDirectMediaInfo, createTimedAbortSignal, downloadHlsInBrowser, normalizeFormats } from '../utils/video'
import { isErrorToastShown } from '../services/interceptors'

export const useVideoStore = defineStore('video', () => {
  const userStore = useUserStore()
  const toastStore = useToastStore()
  const apiService = useApi()
  const api = apiService.axiosInstance
  const videoUrl = ref('')
  const format = ref('auto')
  const isLoading = ref(false)
  const error = ref('')
  const videoInfo = ref<VideoCreate | null>(null)
  const downloadProgress = ref(0)
  const downloadLoaded = ref(0)
  const downloadTotal = ref(0)
  const downloadSpeed = ref(0) // bytes per second, smoothed
  let speedLastLoaded = 0
  let speedLastTime = 0
  watch(downloadLoaded, (loaded) => {
    const now = performance.now()
    if (loaded <= 0 || loaded < speedLastLoaded) {
      speedLastLoaded = loaded
      speedLastTime = now
      if (loaded <= 0) downloadSpeed.value = 0
      return
    }
    const dt = (now - speedLastTime) / 1000
    if (dt >= 0.5) {
      const instant = (loaded - speedLastLoaded) / dt
      downloadSpeed.value = downloadSpeed.value > 0
        ? Math.round(downloadSpeed.value * 0.6 + instant * 0.4)
        : Math.round(instant)
      speedLastLoaded = loaded
      speedLastTime = now
    }
  })
  const downloadStatus = ref<VideoStatus>('idle')
  const availableFormats = ref<VideoFormat[]>([])
  const videoService = createVideoService(api)
  let downloadController: AbortController | null = null
  let statusResetTimer: ReturnType<typeof setTimeout> | null = null

  const clearStatusResetTimer = () => {
    if (statusResetTimer !== null) {
      clearTimeout(statusResetTimer)
      statusResetTimer = null
    }
  }

  const scheduleStatusReset = (expectedStatus: VideoStatus, delay: number) => {
    clearStatusResetTimer()
    statusResetTimer = setTimeout(() => {
      statusResetTimer = null
      if (downloadStatus.value === expectedStatus) {
        downloadStatus.value = 'idle'
        if (expectedStatus === 'completed') {
          downloadProgress.value = 0
          downloadLoaded.value = 0
          downloadTotal.value = 0
        }
      }
    }, delay)
  }

  const resetState = () => {
    clearStatusResetTimer()
    error.value = ''
    downloadProgress.value = 0
    downloadLoaded.value = 0
    downloadTotal.value = 0
    downloadStatus.value = 'idle'
  }

  const setVideoUrl = async (url: string) => {
    videoUrl.value = url
    if (url) {
      await fetchVideoInfo(url)
    } else {
      videoInfo.value = null
      availableFormats.value = []
      resetState()
    }
  }

  const setFormat = (newFormat: string) => {
    format.value = newFormat
    resetState()
  }

  const fetchVideoInfo = async (url: string) => {
    try {
      isLoading.value = true
      error.value = ''
      videoInfo.value = null
      availableFormats.value = []

      const directMedia = !/\.m3u8($|\?)/i.test(url) ? buildDirectMediaInfo(url) : null
      if (directMedia) {
        availableFormats.value = normalizeFormats(directMedia.formats)
        videoInfo.value = { ...directMedia, formats: availableFormats.value }
        if (availableFormats.value.length > 0 && availableFormats.value.every(f => f.vcodec === 'none')) {
          format.value = 'audio'
        } else if (format.value === 'audio') {
          format.value = 'auto'
        }
        return
      }

      const response = await videoService.parse(url)
      if (response.data.code === 200) {
        videoInfo.value = response.data.data
        // 处理formats信息
        if (response.data.data?.formats) {
          availableFormats.value = normalizeFormats(response.data.data.formats)
          videoInfo.value = { ...response.data.data, formats: availableFormats.value }
          if (availableFormats.value.length > 0 && availableFormats.value.every(f => f.vcodec === 'none')) {
            format.value = 'audio'
          }

          if (userStore.isLoggedIn) {
            userStore.fetchProfile()
          }
        }
      } else {
        error.value = response.data.msg || 'Unable to parse this video'
        toastStore.showToast(response.data.msg, 'error')
      }
    } catch (err) {
      error.value = getErrorMessage(err)
      if (!isErrorToastShown(err)) toastStore.showToast(error.value, 'error')
      videoInfo.value = null
      availableFormats.value = []
    } finally {
      isLoading.value = false
    }
  }

  const deleteVideo = async (id: number) => {
    try {
      isLoading.value = true
      const response = await videoService.deleteVideo(id)
      if (response.data.code === 200) {
        toastStore.showToast('Video deleted successfully!', 'success')
      } else {
        toastStore.showToast(response.data.msg, 'error')
      }
    } catch (err) {
      error.value = getErrorMessage(err)
      if (!isErrorToastShown(err)) toastStore.showToast(error.value, 'error')
    } finally {
      isLoading.value = false
    }
  }

  const downloadVideo = async (selectedFormat: VideoFormat) => {
    if (!videoInfo.value?.url || (!selectedFormat.url && !selectedFormat.format_id)) return

    clearStatusResetTimer()
    downloadController?.abort()
    const controller = new AbortController()
    downloadController = controller

    try {
      downloadStatus.value = 'preparing'
      downloadProgress.value = 0
      downloadLoaded.value = 0
      downloadTotal.value = selectedFormat.filesize || 0

      const fileName = (videoInfo.value?.title || 'video').replace(/[\\/:*?"<>|]/g, '_')
      const isYouTube = /(youtube\.com|youtu\.be)/i.test(videoInfo.value?.url || '')
      const isAudioOnly = selectedFormat.vcodec === 'none'
      // YouTube audio-only downloads are transcoded to MP3 by the server,
      // whatever container the source track used (m4a/webm/opus).
      const extension = isYouTube && isAudioOnly ? 'mp3' : (selectedFormat.ext || 'mp4')

      // 优先使用解析出的直链由浏览器原生直下，避免服务端重复下载与带宽占用；
      // 仅当音视频分离且需要带音频合并（acodec === 'none' 且非静音/纯视频模式）时，才回退服务端混流中转。
      const needsServerMux =
        format.value !== 'mute' &&
        selectedFormat.vcodec &&
        selectedFormat.vcodec !== 'none' &&
        selectedFormat.acodec === 'none'

      const directHttpUrl = selectedFormat.url && /^https?:\/\//i.test(selectedFormat.url)
        ? selectedFormat.url
        : null

      // Some CDNs block browser hotlinking (403 without the platform
      // Referer) and HLS playlists cannot be saved as a file directly;
      // opening those URLs just flashes a tab and downloads nothing.
      // Route them through the server download instead.
      const pageUrl = videoInfo.value.url || ''
      const needsServerDownload =
        needsServerMux ||
        (isYouTube && isAudioOnly) ||
        /\.m3u8($|\?)/i.test(directHttpUrl || '') ||
        // YouTube googlevideo URLs are signed for the server egress IP that
        // parsed them; opening one from the user's browser returns 403.
        // Audio-only tracks also need the server to transcode them to MP3.
        /(youtube\.com|youtu\.be|xiaohongshu\.com|xhslink\.com|rednote\.com|bilibili\.com|kuaishou\.com)/i.test(pageUrl)

      // Tencent CDN sends Access-Control-Allow-Origin: *, so fetch the MP4
      // straight from the browser (fast on China networks; the server's
      // overseas egress stalls on Tencent media). Opening the URL in a tab
      // only plays it instead of saving a file.
      if (directHttpUrl && /v\.qq\.com/i.test(pageUrl)) {
        try {
          downloadStatus.value = 'downloading'
          // Tencent CDN throttles single connections hard; pull the file
          // in parallel Range chunks instead (falls back to one stream
          // when Range is not honoured).
          // Tencent CDN stalls Range requests from some networks even
          // though preflight passes; give the probe a short deadline and
          // fall back to a plain single-stream fetch when it stalls.
          const { signal: probeSignal, cleanup: cleanupProbeSignal } = createTimedAbortSignal(controller.signal, 8000)
          const probe = await fetch(directHttpUrl, {
            signal: probeSignal,
            headers: { Range: 'bytes=0-0' },
          }).catch((err) => {
            if (controller.signal.aborted) throw err
            return null
          }).finally(cleanupProbeSignal)
          const rangeTotal = Number((probe?.headers.get('content-range') || '').split('/')[1]) || 0
          let blob: Blob
          if (probe && probe.status === 206 && rangeTotal > 0) {
            await probe.arrayBuffer()
            downloadTotal.value = rangeTotal
            const chunkSize = 4 * 1024 * 1024
            const partCount = Math.ceil(rangeTotal / chunkSize)
            const parts: BlobPart[] = new Array(partCount)
            let loaded = 0
            let next = 0
            const worker = async () => {
              for (;;) {
                const index = next++
                if (index >= partCount) return
                const start = index * chunkSize
                const end = Math.min(rangeTotal, start + chunkSize) - 1
                const partResp = await fetch(directHttpUrl, {
                  signal: controller.signal,
                  headers: { Range: `bytes=${start}-${end}` },
                })
                if (partResp.status !== 206) throw new Error(`HTTP ${partResp.status}`)
                const buf = await partResp.arrayBuffer()
                parts[index] = buf
                loaded += buf.byteLength
                downloadLoaded.value = loaded
                downloadProgress.value = Math.min(99, Math.round((loaded * 100) / rangeTotal))
              }
            }
            await Promise.all(Array.from({ length: Math.min(8, partCount) }, worker))
            blob = new Blob(parts, { type: 'video/mp4' })
          } else {
            const resp = probe?.ok && probe.body && probe.status === 200
              ? probe
              : await fetch(directHttpUrl, { signal: controller.signal })
            if (!resp.ok || !resp.body) throw new Error(`HTTP ${resp.status}`)
            const total = Number(resp.headers.get('content-length')) || selectedFormat.filesize || 0
            downloadTotal.value = total
            const reader = resp.body.getReader()
            const chunks: BlobPart[] = []
            let loaded = 0
            for (;;) {
              const { done, value } = await reader.read()
              if (done) break
              chunks.push(value)
              loaded += value.length
              downloadLoaded.value = loaded
              if (total > 0) downloadProgress.value = Math.min(99, Math.round((loaded * 100) / total))
            }
            blob = new Blob(chunks, { type: 'video/mp4' })
          }
          const objectUrl = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = objectUrl
          link.download = `${fileName}.${extension}`
          document.body.appendChild(link)
          link.click()
          link.remove()
          setTimeout(() => URL.revokeObjectURL(objectUrl), 60000)
          downloadProgress.value = 100
          downloadStatus.value = 'completed'
          toastStore.showToast('Download completed successfully!', 'success')
          scheduleStatusReset('completed', 2500)
          return
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') throw err
          // fall through to server download
          downloadStatus.value = 'preparing'
          downloadProgress.value = 0
          downloadLoaded.value = 0
        }
      }

      if (directHttpUrl && /\.m3u8($|\?)/i.test(directHttpUrl) && !/(youtube\.com|youtu\.be|xiaohongshu\.com|xhslink\.com|rednote\.com|bilibili\.com|kuaishou\.com)/i.test(pageUrl)) {
        try {
          downloadStatus.value = 'downloading'
          const { blob, ext } = await downloadHlsInBrowser(
            directHttpUrl,
            controller.signal,
            (progress, loaded) => {
              downloadLoaded.value = loaded
              downloadProgress.value = progress
            },
          )
          downloadTotal.value = blob.size
          downloadLoaded.value = blob.size
          downloadProgress.value = 100
          const objectUrl = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = objectUrl
          link.download = `${fileName}.${ext}`
          document.body.appendChild(link)
          link.click()
          link.remove()
          setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)

          downloadStatus.value = 'completed'
          scheduleStatusReset('completed', 2500)
          return
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') throw err
          console.warn('[HLS] browser download failed, falling back to server:', err)
          // CORS blocked or encrypted HLS -> fall back to server download
          downloadStatus.value = 'preparing'
          downloadProgress.value = 0
          downloadLoaded.value = 0
          downloadTotal.value = 0
        }
      }

      if (directHttpUrl && !needsServerDownload) {
        const link = document.createElement('a')
        link.href = directHttpUrl
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.setAttribute('download', `${fileName}.${extension}`)
        document.body.appendChild(link)
        link.click()
        link.remove()

        downloadProgress.value = 100
        downloadStatus.value = 'completed'

        scheduleStatusReset('completed', 2500)
        return
      }

      // 回退：音视频分离流或无直链时请求服务端混流下载
      const blob = await videoService.download(
        videoInfo.value.url,
        {
          format_id: selectedFormat.format_id,
          include_audio: format.value !== 'mute',
          quality: selectedFormat.quality
        },
        (progress, loaded, total) => {
          downloadStatus.value = 'downloading'
          downloadLoaded.value = loaded
          // Never show loaded beyond the total (estimates can undershoot).
          if (downloadTotal.value > 0 && loaded > downloadTotal.value) {
            downloadTotal.value = loaded
          }
          if (total > 0) {
            downloadTotal.value = total
            downloadProgress.value = progress
          } else if (selectedFormat.filesize && selectedFormat.filesize > 0) {
            downloadTotal.value = selectedFormat.filesize
            downloadProgress.value = Math.min(99, Math.round((loaded * 100) / selectedFormat.filesize))
          } else {
            // 估算平滑进度（当未知总体大小时）
            downloadProgress.value = Math.min(95, Math.round((1 - Math.exp(-loaded / (15 * 1024 * 1024))) * 100))
          }
        },
        controller.signal
      )

      downloadProgress.value = 100
      if (downloadTotal.value === 0 && downloadLoaded.value > 0) {
        downloadTotal.value = downloadLoaded.value
      }

      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `${fileName}.${extension}`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => window.URL.revokeObjectURL(url), 60000)

      downloadStatus.value = 'completed'
      toastStore.showToast('Download completed successfully!', 'success')

      // 下载完成后2.5秒自动重置回常态
      scheduleStatusReset('completed', 2500)
    } catch (err: any) {
      if (err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError' || err?.name === 'AbortError') {
        downloadStatus.value = 'idle'
        downloadProgress.value = 0
        downloadLoaded.value = 0
        downloadTotal.value = 0
        return
      }

      let errorMessage = getErrorMessage(err)
      if (err?.response?.data instanceof Blob) {
        try {
          const text = await err.response.data.text()
          const json = JSON.parse(text)
          errorMessage = json.detail || json.message || json.msg || errorMessage
        } catch {
          // ignore
        }
      }
      error.value = errorMessage
      downloadStatus.value = 'failed'
      if (!isErrorToastShown(err)) toastStore.showToast(errorMessage, 'error')

      // 失败后3.5秒重置回常态
      scheduleStatusReset('failed', 3500)
    } finally {
      if (downloadController === controller) {
        downloadController = null
      }
    }
  }
  const cancelDownload = () => {
    clearStatusResetTimer()
    if (!downloadController) return
    downloadController.abort()
    downloadController = null
    downloadStatus.value = 'idle'
    downloadProgress.value = 0
    downloadLoaded.value = 0
    downloadTotal.value = 0
  }

  const parseVideo = async () => {
    if (!videoUrl.value) return
    await fetchVideoInfo(videoUrl.value)
  }

  const getVideoHistory = async (offset: number = 0, limit: number = 10) => {
    try {
      isLoading.value = true
      const response = await videoService.getVideoHistory(offset, limit)
      if (response.data.code === 200) {
        return response.data.data
      } else {
        toastStore.showToast(response.data.msg, 'error')
      }
    } catch (err) {
      error.value = getErrorMessage(err)
      if (!isErrorToastShown(err)) toastStore.showToast(error.value, 'error')
    } finally {
      isLoading.value = false
    }
  }

  return {
    videoUrl,
    format,
    isLoading,
    error,
    videoInfo,
    downloadProgress,
    downloadLoaded,
    downloadTotal,
    downloadSpeed,
    downloadStatus,
    availableFormats,
    setVideoUrl,
    setFormat,
    downloadVideo,
    cancelDownload,
    parseVideo,
    resetState,
    getVideoHistory,
    deleteVideo
  }
})
