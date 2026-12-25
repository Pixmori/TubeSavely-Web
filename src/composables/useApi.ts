import { createApiService, type ApiService } from '../services/api'
import { useToastStore } from '../stores/toast'
import { useUserStore } from '../stores/user'

let singletonService: ApiService | null = null

export const useApi = (): ApiService => {
  if (import.meta.env.SSR) {
    return createApiService(useToastStore())
  }

  if (!singletonService) {
    const toastStore = useToastStore()
    singletonService = createApiService(toastStore, {
      onSessionExpired: () => {
        // Resolve lazily to avoid circular initialization while userStore calls useApi().
        const userStore = useUserStore()
        userStore.clearSession()
      }
    })
  }

  return singletonService
}