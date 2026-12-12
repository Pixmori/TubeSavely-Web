import type { AxiosInstance } from 'axios'
import type { ApiResponse, ApiResult } from '../types/api'
import type { Feedback, FeedbackCreate } from '../types/feedback'
import type { FeedbackService } from '../types/services'

export const createFeedbackService = (api: AxiosInstance): FeedbackService => ({
  submit: async (data: FeedbackCreate): ApiResult<Feedback> => {
    const response = await api.post<ApiResponse<Feedback>>('/feedback/', data)
    if (response.data?.code !== 200) {
      throw new Error(response.data?.msg || 'Failed to send feedback')
    }
    return response
  },

  getHistory: (): ApiResult<Feedback[]> => {
    return api.get('/feedback/history')
  },

  getById(id) {
    return api.get(`/feedback/${id}`)
  },
})

export default createFeedbackService
