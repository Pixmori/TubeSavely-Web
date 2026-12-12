import axios, { AxiosError } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createFeedbackService } from './feedback'
import { createInterceptors } from './interceptors'
import type { FeedbackCreate } from '../types/feedback'

const feedback: FeedbackCreate = {
  name: 'Guest',
  email: 'guest@example.com',
  content: 'Contact message',
  type: 'other'
}

describe('feedback submission', () => {
  afterEach(() => vi.unstubAllGlobals())

  it.each([422, 500])('rejects API code %d even when the HTTP status is 200', async (code) => {
    const api = axios.create()
    vi.spyOn(api, 'post').mockResolvedValue({
      status: 200,
      data: { code, msg: 'Feedback was rejected', data: null }
    })

    await expect(createFeedbackService(api).submit(feedback)).rejects.toThrow('Feedback was rejected')
  })

  it('accepts the success response without a feedback record', async () => {
    const api = axios.create()
    const response = { status: 200, data: { code: 200, msg: 'success', data: null } }
    const post = vi.spyOn(api, 'post').mockResolvedValue(response)

    await expect(createFeedbackService(api).submit(feedback)).resolves.toBe(response)
    expect(post).toHaveBeenCalledWith('/feedback/', feedback)
  })

  it.each([
    { name: 'refresh succeeds', refreshedToken: 'renewed', refreshStatus: 200 },
    { name: 'refresh has no session', refreshedToken: null, refreshStatus: 200 },
    { name: 'refresh fails', refreshedToken: null, refreshStatus: 401 }
  ])('retries the same submission once when $name', async ({ refreshedToken, refreshStatus }) => {
    const session = new Map([['token', 'expired']])
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => session.get(key) ?? null,
      setItem: (key: string, value: string) => session.set(key, value),
      removeItem: (key: string) => session.delete(key)
    })
    const calls: Array<[string | undefined, unknown]> = []
    const api = axios.create({
      adapter: async (config) => {
        const authorization = config.headers.toJSON().Authorization
        calls.push([config.url, authorization])
        const refreshing = config.url === '/auth/refresh'
        if (!refreshing) expect(JSON.parse(config.data)).toEqual(feedback)
        const status = refreshing ? refreshStatus : authorization === 'Bearer expired' ? 401 : 200
        const response = {
          config,
          headers: {},
          status,
          statusText: '',
          data: refreshing
            ? { code: refreshedToken ? 200 : 401, data: refreshedToken ? { access_token: refreshedToken } : null }
            : { code: status, data: null }
        }
        if (status === 401) throw new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, response)
        return response
      }
    })
    const showToast = vi.fn()
    createInterceptors(api, { showToast, show: false, message: '', type: 'info' })

    await expect(createFeedbackService(api).submit(feedback)).resolves.toMatchObject({ data: { code: 200 } })
    expect(calls).toEqual([
      ['/feedback/', 'Bearer expired'],
      ['/auth/refresh', undefined],
      ['/feedback/', refreshedToken ? `Bearer ${refreshedToken}` : undefined]
    ])
    expect(session.get('token')).toBe(refreshedToken ?? undefined)
    expect(showToast).not.toHaveBeenCalled()
  })
})
