import axios from 'axios'
import { createInterceptors, type InterceptorOptions } from './interceptors'
import type { ToastStore } from '../stores/toast'
import { createFeedbackService } from './feedback'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? '/api/v1' : 'https://api.tubesavely.com/api/v1')

const createApi = (toastStore: ToastStore, options?: InterceptorOptions) => {
  const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    withCredentials: true,
    maxRedirects: 0,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  createInterceptors(api, toastStore, options)
  return api
}

export const createApiService = (toastStore: ToastStore, options?: InterceptorOptions) => {
  const api = createApi(toastStore, options)

  return {
    axiosInstance: api,
    feedbackService: createFeedbackService(api)
  }
}

export type ApiService = ReturnType<typeof createApiService>
