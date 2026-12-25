import axios, { AxiosError } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createInterceptors, isErrorToastShown } from './interceptors'

function createMemoryStorage(initial: Record<string, string>) {
  const map = new Map(Object.entries(initial))
  return {
    map,
    storage: {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => { map.set(key, value) },
      removeItem: (key: string) => { map.delete(key) },
    },
  }
}

describe('auth refresh interceptors', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('deduplicates concurrent 401 refreshes to a single /auth/refresh request', async () => {
    const { map, storage } = createMemoryStorage({ token: 'expired', userState: '{"id":1}' })
    vi.stubGlobal('localStorage', storage)

    let refreshCalls = 0
    const api = axios.create({
      adapter: async (config) => {
        if (config.url === '/auth/refresh') {
          refreshCalls += 1
          await new Promise(resolve => setTimeout(resolve, 20))
          return {
            config,
            headers: {},
            status: 200,
            statusText: 'OK',
            data: { code: 200, data: { access_token: 'fresh' } },
          }
        }
        const auth = config.headers.toJSON().Authorization
        if (auth === 'Bearer expired') {
          throw new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, {
            config,
            headers: {},
            status: 401,
            statusText: 'Unauthorized',
            data: { detail: 'expired' },
          })
        }
        return {
          config,
          headers: {},
          status: 200,
          statusText: 'OK',
          data: { code: 200, url: config.url },
        }
      },
    })

    const showToast = vi.fn()
    const onSessionExpired = vi.fn()
    createInterceptors(api, { showToast, show: false, message: '', type: 'info' }, { onSessionExpired })

    const [a, b] = await Promise.all([api.get('/users/me'), api.get('/videos/history')])
    expect(refreshCalls).toBe(1)
    expect(a.data).toEqual({ code: 200, url: '/users/me' })
    expect(b.data).toEqual({ code: 200, url: '/videos/history' })
    expect(map.get('token')).toBe('fresh')
    expect(onSessionExpired).not.toHaveBeenCalled()
    expect(showToast).not.toHaveBeenCalled()
  })

  it('calls onSessionExpired and marks error toast shown when refresh fails', async () => {
    const { map, storage } = createMemoryStorage({ token: 'expired', userState: '{"id":1}' })
    vi.stubGlobal('localStorage', storage)

    const api = axios.create({
      adapter: async (config) => {
        throw new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, {
          config,
          headers: {},
          status: 401,
          statusText: 'Unauthorized',
          data: { detail: 'session expired' },
        })
      },
    })

    const showToast = vi.fn()
    const onSessionExpired = vi.fn()
    createInterceptors(api, { showToast, show: false, message: '', type: 'info' }, { onSessionExpired })

    let caught: unknown
    try {
      await api.get('/users/me')
    } catch (err) {
      caught = err
    }

    expect(caught).toBeDefined()
    expect(isErrorToastShown(caught)).toBe(true)
    expect(onSessionExpired).toHaveBeenCalledTimes(1)
    expect(map.has('token')).toBe(false)
    expect(map.has('userState')).toBe(false)
    expect(showToast).toHaveBeenCalledWith('session expired', 'error')
  })

  it('notifies once when concurrent 401 requests share a failing refresh', async () => {
    const { map, storage } = createMemoryStorage({ token: 'expired', userState: '{"id":1}' })
    vi.stubGlobal('localStorage', storage)

    let refreshCalls = 0
    const api = axios.create({
      adapter: async (config) => {
        if (config.url === '/auth/refresh') {
          refreshCalls += 1
          await new Promise(resolve => setTimeout(resolve, 20))
        }
        throw new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, {
          config,
          headers: {},
          status: 401,
          statusText: 'Unauthorized',
          data: { detail: 'session expired' },
        })
      },
    })

    const showToast = vi.fn()
    const onSessionExpired = vi.fn()
    createInterceptors(api, { showToast, show: false, message: '', type: 'info' }, { onSessionExpired })

    const results = await Promise.allSettled([api.get('/users/me'), api.get('/videos/history')])
    expect(refreshCalls).toBe(1)
    expect(results.every(r => r.status === 'rejected')).toBe(true)
    for (const r of results) {
      if (r.status === 'rejected') expect(isErrorToastShown(r.reason)).toBe(true)
    }
    expect(onSessionExpired).toHaveBeenCalledTimes(1)
    expect(showToast).toHaveBeenCalledTimes(1)
    expect(map.has('token')).toBe(false)
    expect(map.has('userState')).toBe(false)
  })
})
