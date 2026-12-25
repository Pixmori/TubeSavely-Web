<template>
  <router-view v-slot="{ Component }">
    <component :is="Component" />
  </router-view>
  <Toast 
    :show="toastStore.show"
    :message="toastStore.message"
    :type="toastStore.type"
  />
</template>

<script setup lang="ts">
import Toast from '@/components/common/Toast.vue'
import { useToastStore } from './stores/toast'
import { onMounted } from 'vue'
import { useUserStore } from './stores/user'

const toastStore = useToastStore()
const userStore = useUserStore()

onMounted(async () => {
  await userStore.ensureSessionRestored()
})
</script>
